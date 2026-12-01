Type vs Interface in TypeScript

Introduction

When I started learning TypeScript, I noticed that type and interface looked almost the same. Both are used to define data structures, but they have some differences.

Main Differences

A type alias allows us to create custom types. We can use it for objects, strings, numbers, unions, and intersections.

type User = {
name: string;
age: number;
};

type Status = "active" | "inactive";

An interface is mainly used to describe the structure of an object.

interface User {
name: string;
age: number;
}

interface Admin extends User {
role: string;
}

Here, Admin gets the properties of User using the extends keyword.

Another difference is declaration merging. Interfaces support declaration merging, but type aliases do not.

When Should We Use Them?

I prefer using interfaces when working with object structures and classes. I use type aliases when I need union types, intersection types, or other custom types. However, both are useful, and the choice depends on the situation.

Conclusion

Both type and interface are important in TypeScript. Understanding their differences helps us write cleaner and more organized code.
