# Day 3 - Arrow Functions

## Topics Covered

- Why Arrow Functions Exist
- Traditional Functions vs Arrow Functions
- Functions as Values
- React Event Handlers
- onClick={handleClick} vs onClick={handleClick()}

---

## Why Arrow Functions?

Arrow functions provide a shorter and cleaner syntax for writing functions. They are widely used in modern JavaScript, TypeScript, and React applications.

---

## Traditional Function

```typescript
function greet(name: string): string {
    return "Hello " + name;
}
```

---

## Arrow Function

```typescript
const greet = (name: string): string => {
    return "Hello " + name;
};
```

---

## Key Learnings

### Functions can be stored inside variables.

Example:

```typescript
const greet = () => {
    console.log("Hello");
};
```

The variable **greet** stores a **function**.

---

### Variables can store different types of values

```typescript
const age = 20;              // number

const name = "Joy";          // string

const skills = ["React"];    // string[]

const student = {};          // object

const greet = () => {};      // function
```

---

## React Event Handlers

Correct

```tsx
<button onClick={handleClick}>
```

Meaning:

> Pass the function to React. React will execute it when the button is clicked.

---

Wrong (in most cases)

```tsx
<button onClick={handleClick()}>
```

Meaning:

> Execute the function immediately while rendering.

---

## Common Beginner Mistake

❌ Thinking that `handleClick` and `handleClick()` are the same.

They are different.

- `handleClick` → Function Reference
- `handleClick()` → Function Execution

---

## Mental Model

Think of a function as a set of instructions.

```text
Function

↓

Store inside a variable

↓

Pass to React

↓

React executes it when needed
```

---

## Takeaway

Today I learned that functions are values that can be stored inside variables. Arrow functions provide a shorter syntax, and React expects a function reference for event handlers like `onClick`.
