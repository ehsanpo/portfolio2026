---
name: typescript-engineering-standards
description: A rigorous TypeScript coding and review standard for AI agents. It enforces strict type safety (banning any and boxed primitives), strict compiler options (strictNullChecks, noUncheckedIndexedAccess), advanced utility types, control flow narrowing, type predicates, and clean interface/class architectures.
---


# 🦾 TypeScript Engineering & Anti-Pattern Standards (AI Coding Skillset)

When generating, refactoring, or reviewing TypeScript code, AI agents must strictly adhere to the following type-safety standards, strict compiler configurations, advanced type utilities, and modern design patterns.


## 1. Strict Typing Guardrails & Core Anti-Patterns

* **Ban `any`:** Never use `any` as a lazy shortcut. It disables the compiler safeguards and opens the door to uncatchable runtime bugs. Use explicit types, generics, or `unknown` instead.


* **Understand `unknown` vs `any`:** Use `unknown` when working with values of uncertain shape. Unlike `any`, `unknown` forces type-checking, narrowing, or assertions before properties can be accessed or assigned.


* **Never Use Boxed Primitive Types:** Avoid using non-primitive wrapper types like `Number`, `String`, `Boolean`, `Symbol`, or `Object`. Always use lowercase primitives (`string`, `number`, `boolean`, `symbol`, `object`).


* **Avoid Silent Failures & Over-Casting:** Do not cast variables to `any` just to bypass linter errors (e.g., `(window as any).doSomething()`). Use proper global augmentations (`declare global`) or type guards instead.



---

## 2. Advanced Type System Features & Utilities

* **Atomic & Reusable Types:** Break down complex types into smaller, atomic pieces. Extract common string literals or unions (e.g., `type Status = 'ACTIVE' | 'INACTIVE'`) and reuse them across multiple interfaces.


* **Control Flow & Type Narrowing:** Rely heavily on TypeScript's Control Flow Analysis (CFA). Use `typeof`, `'property' in object`, `instanceof`, or custom type predicates (`pet is Fish`) to narrow union types naturally.


* **Type Guard Functions & Assertions:** Write custom type guards (`... is Type`) or assertion functions (`asserts condition is Type`) that throw on invalid states rather than failing silently.


* **Literal Widening & `as const`:** Prevent object literals from widening their types during assignment by using `as const` to lock types down to their exact literal values.



---

## 3. Object, Interface, and Class Best Practices

* **Optional Parameters over Overloads:** Avoid writing multiple function overloads that differ only in trailing parameters; favor clean optional parameters (`two?: string`) instead.

