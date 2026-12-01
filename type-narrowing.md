# Understanding Type Narrowing in TypeScript with Examples

## Introduction

While learning TypeScript, I found that a variable can have more than one possible type. For example, a function parameter can accept a string or a number. But sometimes we need to perform different operations depending on the actual type of the value. This is where type narrowing becomes useful.

## What Is Type Narrowing?

Type narrowing means reducing a variable's broad type into a more specific type. TypeScript provides different ways to do this. Some common methods are `typeof`, `instanceof`, and the `in` operator.

## 1. Using typeof

We can use `typeof` to check primitive types such as strings, numbers, and booleans.

```ts
function processInput(value: string | number): string | number {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }

  return value * 10;
}
```

Here, TypeScript understands that the value is a string inside the first block. In the remaining block, it knows that the value is a number.

## 2. Using instanceof

The `instanceof` operator checks whether an object belongs to a particular class.

```ts
class Dog {
  bark(): string {
    return "Woof!";
  }
}

const pet = new Dog();

if (pet instanceof Dog) {
  pet.bark();
}
```

## 3. Using the in Operator

The `in` operator checks whether an object contains a specific property.

```ts
type Admin = { role: string };
type User = { name: string };

function identify(person: Admin | User): string {
  if ("role" in person) {
    return person.role;
  }

  return person.name;
}
```

## Conclusion

Type narrowing makes our code safer and easier to understand. It helps TypeScript identify the correct type before performing an operation. I think it is an important concept for every TypeScript developer because it helps avoid unnecessary type errors.
