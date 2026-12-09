---
name: react-zen-standards
description: A strict, production-ready coding and review system tailored specifically for React and Next.js development. This skill set trains AI agents to enforce robust architectural patterns—such as feature-driven modules, deep components, strict guard clauses, side-effect isolation via custom hooks, and pragmatic state management—while proactively blocking common AI anti-patterns like shallow wrappers, monolithic useEffect blocks, short-circuit 0 rendering bugs, and premature optimization.
---


# 🥋 React Zen Standards : AI Coding Skillset & Guardrails

When generating, refactoring, or reviewing React and Next.js code, AI agents must strictly enforce the following architectural patterns, component depths, state handling matrices, and performance rules.


## 1. Architecture & Component Structure

* **Rule of Deep Components:** Never create shallow components that merely forward props to an HTML element or external library. Components must hide internal complexity (loading/error states, icons, event handlers) behind a simple, clean API.

* **Feature-Driven Modules:** Organize code into self-contained domain modules (`modules/[domain]/`) rather than generic technical buckets (`components/`, `containers/`). Each module owns its components, hooks, utils, and specific api logic.

* **Co-Location & Absolute Paths:** Keep files close to where they're used. Use absolute path aliases (`@modules/...`) for clean imports and effortless restructuring.

* **Rule of Three for Abstraction:** Avoid early abstractions. Duplicate a small piece of code twice if needed; abstract into a shared module *only* on the third occurrence.

* **Wrap External Components:** Always wrap third-party library components (e.g., date pickers, UI kits) in an internal wrapper/adapter to control their API and isolate them from future breaking changes.

* **Component File Order:** Put imports, interfaces/types, and the main exported component at the top of the file. Push utility functions, helpers, and local CSS-in-JS styles to the bottom.


## 2. Comprehensive UI States Matrix (Component & Page Level)

Components must never leave states implicit or rely on fragile boolean flags. Every dynamic component handling data or network requests must explicitly design and handle the full spectrum of UI states:

* **Idle State:** The initial resting state before user interaction or data fetching kicks off.
* **Loading / Loading More State:** Explicit asynchronous pending states. Use skeleton loaders or targeted spinners for non-blocking sections instead of blanking out entire pages with a single global spinner.
* **Empty State:** Handle empty collections or zero-data responses gracefully with helpful fallback UI or call-to-actions, preventing broken layouts or undefined mapping crashes.
* **Partial / Throttled State:** Handle incomplete data feeds, slow network payloads, or truncated streaming tokens gracefully without breaking layout stability.
* **Error / Failure State:** Never let components crash silently or show blank screens. Wrap volatile sections in error boundaries and handle API rejection explicitly with recovery options or error messages.
* **Success / Complete State:** The clean happy path representing valid data rendering.


## 3. Declarative Rendering & Conditionals

* **Guard Clauses & Early Returns:** Always handle loading, errors, and exceptional states with guard clauses (`if (loading) return null;`) *before* the main return statement. The main return must represent the clean "happy path".


* **Avoid Short-Circuit `0` Bugs:** Never use short-circuit rendering (`count && <p>{count}</p>`) when dealing with numbers or values that can evaluate to `0`, which accidentally prints `0` in the UI. Default to explicit ternary operators (`count ? <p>{count}</p> : null`).


* **Component Maps for Complex Logic:** Avoid long conditional chains, nested ternaries, or `if-else` blocks in JSX. Use object-based component maps or dictionaries to dynamically resolve components and handlers based on state identifiers.


* **Always Destructure Props:** Destructure props directly in the component function signature and assign default values inline (avoiding legacy `defaultProps`).


* **Avoid Nested Render Functions:** Never define helper render functions (`renderHeader()`) inside a component body. Extract them into proper standalone child components to avoid closure bugs and scattered JSX.


## 4. `useEffect` Mastery & Custom Hook Encapsulation

* **Granular, Single-Purpose Effects:** Never combine unrelated side-effects (e.g., data fetching, window event listeners, timers) into a single monolithic `useEffect`. Write multiple smaller, focused effects that handle one concern each.


* **No Effects for Computed Data:** Never use `useEffect` and extra state variables to compute derivative data (like array lengths or filtered totals). Compute them inline or use `useMemo`.


* **Events vs. Effects:** Do not handle user interactions or imperative triggers inside `useEffect` via tracking flags. Execute event handlers directly on user actions.


* **Extract Component Body to Custom Hooks:** When a component's body grows complex with state definitions, handlers, and effects, extract the entire logic layer into a custom hook (`useFeature()`) so the component remains a pure, presentation-focused function.


## 5. State Management & Data Flow

* **Skip Heavy State Libraries Unless Needed:** For small-to-medium apps, avoid global state management libraries. Lean on React's built-in `useReducer` paired with Context used strictly as an implementation detail behind custom hooks.


* **Abstract Reducers:** Never leak raw `dispatch` calls and action type string constants into components. Encapsulate `useReducer` inside a custom hook that exposes named, semantic action functions (e.g., `updateBook(book)` instead of `dispatch({ type: 'UPDATE', ... })`).


* **Composition Over Context:** Before resorting to Context or prop-drilling through multiple layers, use React component composition (`children` prop slots) to pass elements cleanly down the tree.


## 6. Testing Principles

* **Arrange-Act-Assert (AAA):** Format every test clearly into three distinct phases: Arrange data/mocks, Act on the component/events, and Assert the outcome.


* **Focus on Integration Tests:** Prioritize integration tests over isolated unit tests when time is limited; test complete features and user flows as a black box.


* **Never Test Third-Party Libraries:** Do not write tests validating external library internals; focus solely on your own business logic and component integrations.


* **Ignore Arbitrary Coverage Percentages:** Code coverage measures quantity, not quality. Focus testing effort on complex stateful logic and happy paths rather than chasing arbitrary percentage metrics.


* **Keep Tests Co-Located:** Place testing files directly next to the component implementation folder.


## 7. Performance & Optimization

* **Avoid Premature Optimization:** Do not memoize everything (`useCallback`, `useMemo`, `React.memo`) blindly. Optimizations introduce overhead; focus first on clear component structure, code-splitting by route, and clean algorithms.


* **Code Splitting:** Split applications into separate chunks by top-level routes to dramatically cut down initial bundle size and parsing overhead.