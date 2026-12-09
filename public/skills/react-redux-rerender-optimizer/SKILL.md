---
name: react-redux-rerender-optimizer
description: A specialized AI coding and review skill set dedicated to diagnosing and preventing unnecessary component re-renders in React and Redux applications. It enforces granular selector design, O(1) Map state structures, shallow equality checks, memoization via Reselect, and clean custom hook abstractions.
---


## 1. Granular Selector Design (Select Only What You Need)

* **Never Select Broad State Blobs:** Avoid generic hooks or selectors that return large objects or full lists of state (e.g., `const { hasCapability } = useCapabilities()`) if components only require a tiny fraction of that data. Any change to unrelated properties will trigger unnecessary re-renders.
* **Favor Many Small Selectors:** Align with Redux best practices by writing fine-grained, parameter-driven selectors (e.g., `selectOwnUserHasCapability(state, Capabilities.VIDEO)`). Components must subscribe *only* to the exact minimal slice of state they care about.
* **Pre-baked Combinations:** For complex condition checks (e.g., "Google Contact OR Calendar capability") where inline expressions get messy, provide pre-baked combination selectors rather than forcing components to assemble them manually.

## 2. Redux State Structure & O(1) Lookups

* **Optimize Data Structures for Performance:** Avoid storing capabilities or collections as linear arrays/lists (`List`) where checks require O(n) iteration (e.g., `.find()`).
* **Use Maps for Instant Lookups:** Structure state collections as Maps (`Map`) so that lookups (`.get()`, `.has()`) operate at **O(1)** complexity, drastically cutting down computational overhead during state evaluation.

## 3. Alternative Optimization & Ergonomic Patterns

* **`useSelector` with `shallowEqual`:** When a component needs a small grouped object of boolean flags, use `shallowEqual` as the second argument in `useSelector` to prevent reference-change re-renders, while balancing code readability.
* **Memoized Selectors (Reselect):** When multiple components depend on overlapping or expensive derived data calculations, implement memoized selectors using Reselect (`createSelector`) to cache computations and fire updates only when the relevant state genuinely shifts.
* **Ergonomic Custom Hooks:** Wrap granular selectors into clean custom hook APIs (e.g., `useOwnUserCapabilities([Capabilities.VIDEO, Capabilities.AUDIO])`) to keep component code clean and developer-friendly without sacrificing fine-grained re-render control under the hood.
