# TypeScript Practice Topics

Use this file as a step-by-step TypeScript practice roadmap. Complete one topic at a time. For each topic, read the concept, write small examples, then solve the practice tasks.

## 1. TypeScript Setup

Learn:
- What TypeScript is
- Installing TypeScript
- `tsc` compiler
- `tsconfig.json`
- Running TypeScript with Node.js

Practice:
- Create a `hello.ts` file.
- Compile it to JavaScript using `tsc`.
- Create a basic `tsconfig.json`.
- Enable `strict` mode.

## 2. Basic Types

Learn:
- `string`
- `number`
- `boolean`
- `null`
- `undefined`
- `symbol`
- `bigint`

Practice:
- Create variables using each basic type.
- Try assigning a wrong value and observe the error.
- Write a function that accepts a name and age.

## 3. Type Inference

Learn:
- How TypeScript guesses types
- When explicit types are useful

Practice:
- Create variables without type annotations.
- Hover or inspect their inferred types in your editor.
- Compare inferred types with manually written types.

## 4. Arrays

Learn:
- `string[]`
- `number[]`
- `Array<T>`
- Readonly arrays

Practice:
- Create an array of user names.
- Create an array of prices.
- Write a function that returns the total of all prices.
- Try modifying a readonly array.

## 5. Tuples

Learn:
- Fixed-length arrays
- Tuple element types
- Optional tuple values
- Named tuples

Practice:
- Create a tuple for `[id, username]`.
- Create a tuple for `[statusCode, message]`.
- Write a function that returns a tuple.

## 6. Objects

Learn:
- Object type annotations
- Optional properties
- Readonly properties
- Nested objects

Practice:
- Create a `User` object with `id`, `name`, and `email`.
- Add an optional `phone` property.
- Make `id` readonly.
- Create a nested `address` object.

## 7. Type Aliases

Learn:
- `type`
- Reusable object types
- Primitive aliases
- Union aliases

Practice:
- Create a `User` type.
- Create a `Product` type.
- Create a `Status` type with possible values `"pending"`, `"success"`, and `"failed"`.

## 8. Interfaces

Learn:
- `interface`
- Object contracts
- Extending interfaces
- Interface merging

Practice:
- Create a `Person` interface.
- Extend it with an `Employee` interface.
- Create a function that accepts an `Employee`.

## 9. Type Alias vs Interface

Learn:
- Similarities
- Differences
- When to use each

Practice:
- Create the same object shape using both `type` and `interface`.
- Extend an interface.
- Create a union type with `type`.

## 10. Union Types

Learn:
- `string | number`
- Union narrowing
- Literal unions

Practice:
- Write a function that accepts `string | number`.
- Use `typeof` to handle each case.
- Create a `Role` type: `"admin" | "user" | "guest"`.

## 11. Literal Types

Learn:
- String literals
- Number literals
- Boolean literals

Practice:
- Create a `Direction` type: `"left" | "right" | "up" | "down"`.
- Create a function that accepts only valid directions.
- Try passing an invalid direction.

## 12. Functions

Learn:
- Parameter types
- Return types
- Optional parameters
- Default parameters
- Rest parameters

Practice:
- Write an `add` function.
- Write a `greet` function with an optional name.
- Write a function that accepts any number of scores and returns the average.

## 13. Function Types

Learn:
- Function signatures
- Callback types
- Type aliases for functions

Practice:
- Create a `MathOperation` function type.
- Write functions for add, subtract, multiply, and divide.
- Write a function that accepts another function as a callback.

## 14. Void, Never, Unknown, and Any

Learn:
- `void`
- `never`
- `unknown`
- `any`
- Why `any` should be avoided

Practice:
- Write a function that returns nothing.
- Write a function that throws an error.
- Accept an `unknown` value and safely check its type.
- Rewrite an `any` example using `unknown`.

## 15. Type Narrowing

Learn:
- `typeof`
- `instanceof`
- `in` operator
- Equality narrowing
- Truthiness checks

Practice:
- Narrow `string | number`.
- Narrow objects using the `in` operator.
- Narrow class instances using `instanceof`.

## 16. Custom Type Guards

Learn:
- Type predicate syntax
- `value is Type`

Practice:
- Create a `User` type.
- Write an `isUser` function.
- Use the guard before accessing user properties.

## 17. Enums

Learn:
- Numeric enums
- String enums
- Const enums
- Enum alternatives using literal unions

Practice:
- Create a `Status` enum.
- Create a `UserRole` enum.
- Rewrite one enum as a literal union.

## 18. Classes

Learn:
- Class properties
- Constructors
- Methods
- Public members

Practice:
- Create a `Person` class.
- Add `name` and `age`.
- Add a method called `introduce`.

## 19. Class Access Modifiers

Learn:
- `public`
- `private`
- `protected`
- `readonly`

Practice:
- Create a `BankAccount` class.
- Make `balance` private.
- Add deposit and withdraw methods.
- Make account number readonly.

## 20. Inheritance

Learn:
- `extends`
- `super`
- Method overriding

Practice:
- Create an `Animal` base class.
- Create `Dog` and `Cat` subclasses.
- Override a `makeSound` method.

## 21. Abstract Classes

Learn:
- `abstract class`
- Abstract methods
- Shared base behavior

Practice:
- Create an abstract `Shape` class.
- Add an abstract `getArea` method.
- Create `Circle` and `Rectangle` classes.

## 22. Interfaces with Classes

Learn:
- `implements`
- Class contracts

Practice:
- Create a `Logger` interface.
- Create a `ConsoleLogger` class.
- Create a `FileLogger` class mock.

## 23. Generics

Learn:
- Generic functions
- Generic arrays
- Generic interfaces
- Generic classes

Practice:
- Write an identity function using generics.
- Create a generic `ApiResponse<T>` type.
- Create a generic `Box<T>` class.

## 24. Generic Constraints

Learn:
- `extends`
- Constraining generic types
- `keyof` constraints

Practice:
- Write a function that accepts any object with a `length` property.
- Write a function that gets a property by key.
- Prevent invalid keys with `keyof`.

## 25. Keyof Operator

Learn:
- `keyof`
- Object key unions
- Safe property access

Practice:
- Create a `User` type.
- Create a `UserKey` type using `keyof User`.
- Write a function that accepts only valid user keys.

## 26. Typeof Operator in Types

Learn:
- Using `typeof` in type positions
- Deriving types from values

Practice:
- Create a settings object.
- Derive a `Settings` type from it.
- Write a function that accepts `Settings`.

## 27. Indexed Access Types

Learn:
- `Type["property"]`
- Accessing nested property types

Practice:
- Create a `User` type with nested `profile`.
- Extract the profile type.
- Extract a union from an array type.

## 28. Mapped Types

Learn:
- Mapping over keys
- Creating new object types
- Optional and readonly mapping

Practice:
- Create your own `Readonly<T>` type.
- Create your own `Partial<T>` type.
- Create a type that converts all fields to booleans.

## 29. Conditional Types

Learn:
- `T extends U ? X : Y`
- Type-level branching

Practice:
- Create an `IsString<T>` type.
- Create a type that extracts array item types.
- Create a type that unwraps promise values.

## 30. Utility Types

Learn:
- `Partial<T>`
- `Required<T>`
- `Readonly<T>`
- `Pick<T, K>`
- `Omit<T, K>`
- `Record<K, T>`
- `Exclude<T, U>`
- `Extract<T, U>`
- `ReturnType<T>`
- `Parameters<T>`
- `Awaited<T>`

Practice:
- Use `Partial` for update data.
- Use `Pick` for public user data.
- Use `Omit` to remove sensitive fields.
- Use `Record` for role permissions.

## 31. Template Literal Types

Learn:
- String pattern types
- Combining unions into strings

Practice:
- Create event names like `user:create`, `user:update`, and `user:delete`.
- Create CSS size types like `10px`, `2rem`, and `50%`.

## 32. Discriminated Unions

Learn:
- Tagged object unions
- Exhaustive checks

Practice:
- Create `LoadingState`, `SuccessState`, and `ErrorState`.
- Use a `status` field as the discriminator.
- Render different output based on the status.

## 33. Exhaustiveness Checking

Learn:
- `never`
- Compile-time checking for missing union cases

Practice:
- Create a `switch` over a union type.
- Add a default case that assigns to `never`.
- Add a new union member and observe the error.

## 34. Modules

Learn:
- `export`
- `import`
- Default exports
- Named exports
- Type-only imports

Practice:
- Create separate files for user types and user functions.
- Export and import them.
- Use `import type`.

## 35. Declaration Files

Learn:
- `.d.ts` files
- Declaring external modules
- Global type declarations

Practice:
- Create a simple `.d.ts` file.
- Declare a global app version constant.
- Declare a module for an untyped package.

## 36. Error Handling

Learn:
- Typed errors
- `unknown` in catch blocks
- Safe error narrowing

Practice:
- Write a `try/catch` block.
- Narrow the caught error before reading `message`.
- Create a custom error class.

## 37. Async TypeScript

Learn:
- Typed promises
- `async` and `await`
- Promise return types

Practice:
- Write a function that returns `Promise<string>`.
- Create a fake API call.
- Type the response data.

## 38. Fetch and API Types

Learn:
- Typing API responses
- Runtime validation basics
- Avoiding blind type assertions

Practice:
- Create a `Post` type.
- Fetch posts from an API.
- Validate that the returned data has expected fields.

## 39. Type Assertions

Learn:
- `as`
- Double assertions
- `as const`
- Risks of unsafe assertions

Practice:
- Use `as const` on a config object.
- Convert a broad type into a narrower type only after checking it.
- Find an unsafe assertion and replace it with narrowing.

## 40. Const Assertions

Learn:
- Literal preservation
- Readonly object values
- Readonly tuples

Practice:
- Create a readonly route config.
- Extract route names from the config.
- Create a tuple using `as const`.

## 41. The Satisfies Operator

Learn:
- `satisfies`
- Preserving literal types while checking shape

Practice:
- Create a route config that satisfies `Record<string, Route>`.
- Compare `satisfies` with direct type annotation.

## 42. Strict Mode

Learn:
- `strict`
- `noImplicitAny`
- `strictNullChecks`
- `strictFunctionTypes`
- `strictPropertyInitialization`

Practice:
- Enable strict mode.
- Fix all strict mode errors in a small file.
- Compare behavior with strict mode disabled.

## 43. Null and Undefined

Learn:
- Optional chaining
- Nullish coalescing
- Non-null assertions
- Safe null checks

Practice:
- Create a possibly undefined user.
- Safely access nested properties.
- Replace a non-null assertion with a real check.

## 44. Optional and Readonly Properties

Learn:
- `?`
- `readonly`
- Optional object fields
- Immutable data patterns

Practice:
- Create a readonly settings object.
- Create a user draft with optional fields.
- Write a function that accepts readonly input.

## 45. DOM Types

Learn:
- DOM element types
- Event types
- Type narrowing DOM elements

Practice:
- Select an input element.
- Safely check it is an `HTMLInputElement`.
- Add a typed click event listener.

## 46. TypeScript with React

Learn:
- Typing props
- Typing state
- Typing events
- `ReactNode`
- `PropsWithChildren`

Practice:
- Create a typed button component.
- Create a typed form component.
- Type an input change event.

## 47. TypeScript with Node.js

Learn:
- Node types
- Environment variables
- File system types
- Process types

Practice:
- Read an environment variable safely.
- Create a typed config object.
- Read a JSON file and validate its shape.

## 48. TypeScript with Express

Learn:
- Request and response types
- Typed route handlers
- Middleware types

Practice:
- Create a typed Express route.
- Type request params.
- Type request body.
- Add typed error middleware.

## 49. TypeScript with Forms

Learn:
- Form data types
- Validation result types
- Error maps

Practice:
- Create a `LoginForm` type.
- Create a validation function.
- Return typed validation errors.

## 50. TypeScript with APIs

Learn:
- DTOs
- Request types
- Response types
- Error response types

Practice:
- Create `CreateUserRequest`.
- Create `UserResponse`.
- Create `ApiError`.
- Write a function that returns a discriminated API result.

## 51. Runtime Validation

Learn:
- Why TypeScript does not validate runtime data
- Manual validation
- Schema libraries such as Zod

Practice:
- Validate an unknown API response manually.
- Create a schema with Zod.
- Infer a TypeScript type from a Zod schema.

## 52. Project Structure

Learn:
- Organizing types
- Separating domain logic
- Avoiding global type clutter

Practice:
- Create folders for `types`, `utils`, `services`, and `models`.
- Move related code into modules.
- Re-export common types from an index file.

## 53. TypeScript Compiler Options

Learn:
- `target`
- `module`
- `lib`
- `outDir`
- `rootDir`
- `moduleResolution`
- `esModuleInterop`
- `skipLibCheck`

Practice:
- Create different `tsconfig` files.
- Compile to different JavaScript targets.
- Change module output and inspect the result.

## 54. Debugging Type Errors

Learn:
- Reading compiler messages
- Finding the source of type mismatch
- Simplifying complex types

Practice:
- Create intentional type errors.
- Fix one error at a time.
- Use helper types to inspect complex types.

## 55. Testing TypeScript

Learn:
- Unit tests with TypeScript
- Test runner setup
- Type-safe test data

Practice:
- Set up a small test runner.
- Test a typed utility function.
- Create reusable typed mock data.

## 56. Type-Level Practice

Learn:
- Thinking in types
- Transforming types
- Reusable generic helpers

Practice:
- Build a `Nullable<T>` helper.
- Build a `DeepReadonly<T>` helper.
- Build a `ValueOf<T>` helper.
- Build a `Flatten<T>` helper.

## 57. Common TypeScript Mistakes

Learn:
- Overusing `any`
- Unsafe assertions
- Confusing type and value space
- Forgetting runtime validation
- Making types too complex

Practice:
- Refactor an `any`-heavy file.
- Replace unsafe casts with narrowing.
- Simplify an overly complex generic type.

## 58. Mini Project: Todo App Types

Build:
- `Todo` type
- `CreateTodoInput` type
- `UpdateTodoInput` type
- `TodoStatus` union
- Functions to create, update, complete, and filter todos

Goal:
- Practice object types, unions, utility types, and functions.

## 59. Mini Project: User Management

Build:
- `User`
- `AdminUser`
- `PublicUser`
- `CreateUserRequest`
- `UpdateUserRequest`
- Role-based permissions

Goal:
- Practice interfaces, inheritance, `Pick`, `Omit`, and `Record`.

## 60. Mini Project: Typed API Client

Build:
- Generic API response type
- Success and error result types
- Typed fetch wrapper
- Runtime response validation

Goal:
- Practice generics, async code, discriminated unions, and runtime safety.

## 61. Mini Project: Shopping Cart

Build:
- `Product`
- `CartItem`
- `Cart`
- Add, remove, update quantity, and calculate total functions

Goal:
- Practice arrays, objects, readonly data, and function types.

## 62. Mini Project: Form Validator

Build:
- Typed form values
- Field-level validation rules
- Validation error map
- Generic validation helper

Goal:
- Practice generics, mapped types, and indexed access types.

## 63. Mini Project: Event System

Build:
- Event name union
- Event payload map
- Typed `emit` function
- Typed `on` function

Goal:
- Practice `keyof`, generics, mapped types, and template literal types.

## 64. Mini Project: State Machine

Build:
- Loading, success, and error states
- Allowed transitions
- Transition function
- Exhaustive rendering function

Goal:
- Practice discriminated unions, `never`, and safe state handling.

## 65. Final Practice Checklist

Complete:
- Write code with `strict` mode enabled.
- Avoid `any` unless absolutely necessary.
- Prefer `unknown` for unsafe external data.
- Use narrowing before accessing uncertain values.
- Use utility types to avoid duplication.
- Use generics only when they make code more reusable.
- Validate external data at runtime.
- Keep types readable and close to the code they describe.

