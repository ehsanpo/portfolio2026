"""Export public token-usage totals from the local 9router daily rollups."""

import json
import re
import sqlite3
from contextlib import closing
from datetime import date, timedelta
from pathlib import Path
from tempfile import NamedTemporaryFile

DATABASE_URI = "file:C:/Users/ep/AppData/Roaming/9router/db/data.sqlite?mode=ro"
OUTPUT = Path(__file__).resolve().parents[1] / "src" / "data" / "token-usage.json"
WINDOW_DAYS = (30, 60)
MODEL_LIMIT = 8
METRICS = {
    "inputTokens": "promptTokens",
    "outputTokens": "completionTokens",
    "cachedTokens": "cachedTokens",
    "requests": "requests",
}
MODEL_METRICS = ("inputTokens", "outputTokens", "requests")
LABEL = re.compile(r"(?:@cf/)?[A-Za-z0-9][A-Za-z0-9._:/+\-]{0,159}")
PRIVATE_VALUE = re.compile(
    r"sk-|[A-Z0-9.!#$%&'*+/=?^_`{|}~\-]+@[A-Z0-9.-]+"
    r"|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}|[a-f0-9]{32}",
    re.IGNORECASE,
)


def read_rows():
    with closing(sqlite3.connect(DATABASE_URI, uri=True)) as db:
        db.execute("BEGIN")
        anchor_key, = db.execute("SELECT MAX(dateKey) FROM usageDaily").fetchone()
        if anchor_key is None:
            raise ValueError("usageDaily is empty; no snapshot was written.")
        anchor = date.fromisoformat(anchor_key)
        start = anchor - timedelta(days=max(WINDOW_DAYS) - 1)
        rows = db.execute(
            "SELECT dateKey, data FROM usageDaily "
            "WHERE dateKey BETWEEN ? AND ? ORDER BY dateKey",
            (start.isoformat(), anchor.isoformat()),
        ).fetchall()
    return anchor, rows


def read_metrics(raw, fields):
    result = {}
    for field in fields:
        source = METRICS[field]
        value = raw.get(source)
        if type(value) is not int or value < 0:
            raise ValueError(f"Invalid usageDaily counter: {source} must be a nonnegative integer.")
        result[field] = value
    return result


def read_label(raw, field):
    label = raw.get(field)
    if not isinstance(label, str) or not LABEL.fullmatch(label) or PRIVATE_VALUE.search(label):
        raise ValueError(f"Unsafe usageDaily {field} label; no snapshot was written.")
    return label


def parse_row(date_key, source):
    day = date.fromisoformat(date_key)
    if day.isoformat() != date_key:
        raise ValueError("usageDaily dateKey must use YYYY-MM-DD.")
    raw = json.loads(source)
    if not isinstance(raw, dict) or not isinstance(raw.get("byModel"), dict):
        raise ValueError("usageDaily rows must contain a byModel object.")
    metrics = read_metrics(raw, METRICS)
    models = []
    needs_reconciliation = False
    for model in raw["byModel"].values():
        if not isinstance(model, dict):
            raise ValueError("usageDaily byModel entries must be objects.")
        identity = read_label(model, "rawModel"), read_label(model, "provider")
        # 9router can omit both token counters when every request for a model fails.
        if "promptTokens" not in model and "completionTokens" not in model:
            requests = read_metrics(model, ("requests",))["requests"]
            errors = model.get("errors")
            if requests > 0 and type(errors) is int and errors == requests:
                models.append((identity, {"inputTokens": 0, "outputTokens": 0, "requests": requests}))
                needs_reconciliation = True
                continue
        models.append((identity, read_metrics(model, MODEL_METRICS)))

    if needs_reconciliation and any(
        sum(usage[field] for _, usage in models) != metrics[field] for field in MODEL_METRICS
    ):
        raise ValueError("Incomplete usageDaily model counters do not reconcile with daily totals.")
    return day, metrics, models


def summarize(anchor, days, rows):
    start = anchor - timedelta(days=days - 1)
    totals = dict.fromkeys(METRICS, 0)
    daily_series = []
    model_totals = {}
    active_days = 0

    for day, metrics, models in rows:
        if day < start:
            continue
        for field, value in metrics.items():
            totals[field] += value
        active_days += metrics["requests"] > 0
        daily_series.append({"date": day.isoformat(), **{key: metrics[key] for key in MODEL_METRICS}})
        for identity, usage in models:
            model = model_totals.setdefault(identity, dict.fromkeys(MODEL_METRICS, 0))
            for field, value in usage.items():
                model[field] += value

    ranked = sorted(
        model_totals.items(),
        key=lambda item: (-(item[1]["inputTokens"] + item[1]["outputTokens"]), item[0]),
    )[:MODEL_LIMIT]
    requests = totals["requests"]
    return {
        "totalInputTokens": totals["inputTokens"],
        "totalOutputTokens": totals["outputTokens"],
        "totalCachedTokens": totals["cachedTokens"],
        "totalRequests": requests,
        "availableDays": len(daily_series),
        "activeDays": active_days,
        "dateRange": {"start": start.isoformat(), "end": anchor.isoformat()},
        "dailySeries": daily_series,
        "topModels": [
            {
                "model": model,
                "provider": provider,
                **usage,
                "sharePercent": round(100 * usage["requests"] / requests, 2) if requests else 0,
            }
            for (model, provider), usage in ranked
        ],
    }


def write_snapshot(snapshot):
    serialized = json.dumps(snapshot, indent=2, allow_nan=False) + "\n"
    if PRIVATE_VALUE.search(serialized):
        raise ValueError("Snapshot contains a possible private identifier; no snapshot was written.")

    # Replace only after validation and a complete write, preserving the prior export on failure.
    with NamedTemporaryFile(
        mode="w", encoding="utf-8", newline="\n", dir=OUTPUT.parent, delete=False
    ) as temp:
        temporary_path = Path(temp.name)
        try:
            temp.write(serialized)
            temp.close()
            temporary_path.replace(OUTPUT)
        finally:
            temporary_path.unlink(missing_ok=True)


def main():
    try:
        anchor, raw_rows = read_rows()
        rows = [parse_row(day, data) for day, data in raw_rows]
        snapshot = {f"{days}d": summarize(anchor, days, rows) for days in WINDOW_DAYS}
        write_snapshot(snapshot)
    except json.JSONDecodeError:
        raise SystemExit("Token sync failed: usageDaily contains malformed JSON.") from None
    except sqlite3.Error:
        raise SystemExit("Token sync failed: could not read the local 9router usageDaily table.") from None
    except OSError:
        raise SystemExit("Token sync failed: could not write src/data/token-usage.json.") from None
    except ValueError as error:
        message = str(error)
        if message.startswith("Invalid isoformat string"):
            message = "usageDaily dateKey must use YYYY-MM-DD."
        raise SystemExit(f"Token sync failed: {message}") from None

    print("Updated src/data/token-usage.json.")


if __name__ == "__main__":
    main()
