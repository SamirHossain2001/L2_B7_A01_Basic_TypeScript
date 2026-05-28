# Type Safety with `any`, `unknown` and Type Narrowing

In TypeScript, `any` and `unknown` can both be used when we do not know the type of data. But `unknown` is safer than `any`.

## Why is `any` called a type safety hole?

`any` is called a type safety hole because it turns off TypeScript type checking. When we use `any`, TypeScript does not check if we are using the value/methods correctly.

### Example

```ts
let data: any = "Hello";

console.log(data.toUpperCase()); // Works
console.log(data.toFixed()); // No TypeScript error, but runtime error
```

Here, `data` is actually a string. But TypeScript still allows `toFixed()`. This is dangerous because `toFixed()` works with numbers only. So the code can break when we run it.

## Why is `unknown` safer?

`unknown` is safer because TypeScript does not allow us to use the value directly. We must check the type first.

### Example

```ts
let data: unknown = "Hello";

console.log(data.toUpperCase()); // Immediately show error
```

TypeScript gives an error because it does not know if `data` is a string. So we need to check the type first.

```ts
let data: unknown = "Hello";

if (typeof data === "string") {
  console.log(data.toUpperCase());
}
```

Now it is safe. TypeScript knows that `data` is a string inside the `if` block.

## What is Type Narrowing?

Type narrowing means checking the type before using a value. It helps TypeScript understand the real type of a value.

### Example

```ts
function printValue(value: unknown) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }

  if (typeof value === "number") {
    console.log(value.toFixed(2));
  }
}
```

Here, TypeScript checks the type step by step. Inside the first `if`, TypeScript knows `value` is a string. Inside the second `if`, TypeScript knows `value` is a number. This is called type narrowing.
