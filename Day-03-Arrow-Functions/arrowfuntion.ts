// Day 3 - Arrow Functions

// Traditional Function
function greet(name: string): string {
    return "Hello " + name;
}

console.log(greet("Joy"));

// Arrow Function
const welcome = (name: string): string => {
    return "Welcome " + name;
};

console.log(welcome("Joy"));

// Arrow Function with Two Parameters
const multiply = (a: number, b: number): number => {
    return a * b;
};

console.log(multiply(5, 4));

// Function Stored in a Variable
const sayHello = (): void => {
    console.log("Hello");
};

sayHello();

// React Event Handler Example
const handleClick = (): void => {
    console.log("Button Clicked");
};

// React Example (Reference Only)
// <button onClick={handleClick}>Click Me</button>
// <button onClick={handleClick()}>❌ Wrong (Runs Immediately)
