---
title: Example 
description: Explore SatisScript through practical examples, starting with simple output and moving towards conditions, loops, and expressions.
---

# SatisScript Examples

Explore SatisScript through practical examples, starting with simple output and moving towards conditions, loops, and expressions.

## 1. Hello World

The simplest SatisScript program.

```js
print("Hello, World!");
```

## 2. Printing Multiple Values

```js
print("Welcome to SatisScript");
print("Small Language. Big Possibilities.");
print(2026);
```

## 3. Variables

Use `let` to declare a variable whose value can change.

```js
let name = "Prasoon";
let age = 17;

print(name);
print(age);
```

## 4. Constants

Use `const` to declare a variable that cannot be reassigned.

```js
const language = "SatisScript";
const version = 1;

print(language);
print(version);
```

## 5. Data Types

SatisScript supports numbers, strings, and booleans.

```js
let score = 95;
let username = "Developer";
let isActive = true;

print(score);
print(username);
print(isActive);
```

## 6. Arithmetic Operations

Perform basic mathematical calculations.

```js
let a = 20;
let b = 5;

print(a + b);
print(a - b);
print(a * b);
print(a / b);
```

## 7. String Variables

```js
let firstName = "Prasoon";
let project = "SatisScript";

print(firstName);
print(project);
```

## 8. String Interpolation

Use `f` strings to include variables inside strings.

```js
let name = "Prasoon";

print(f"Hello, ${name}!");
print(f"Welcome to ${name}'s project.");
```

## 9. Boolean Values

```js
let isReady = true;
let isCompleted = false;

print(isReady);
print(isCompleted);
```

## 10. Comparison Operators

Compare values using comparison operators.

```js
let a = 10;
let b = 20;

print(a < b);
print(a > b);
print(a == b);
```

## 11. If Statement

Execute code when a condition is true.

```js
let age = 18;

if (age > 17) {
    print("Eligible");
}
```

## 12. If-Else Statement

Choose between two execution paths.

```js
let number = 10;

if (number > 0) {
    print("Positive number");
} else {
    print("Zero or negative number");
}
```

## 13. Nested Conditions

Place an `if` statement inside another condition.

```js
let number = 15;

if (number > 0) {
    if (number > 10) {
        print("Greater than 10");
    } else {
        print("Between 1 and 10");
    }
} else {
    print("Not positive");
}
```

## 14. Condition-Based For Loop

Use a `for` loop to repeat code while a condition remains true.

```js
let count = 1;

for (; count < 6;) {
    print(count);
    count = count + 1;
}
```

## 15. Countdown

```js
let number = 5;

for (; number > 0;) {
    print(number);
    number = number - 1;
}

print("Finished!");
```

## 16. Sum of Numbers

```js
let number = 1;
let total = 0;

for (; number < 6;) {
    total = total + number;
    number = number + 1;
}

print(total);
```

## 17. Checking a Score

```js
let score = 85;

if (score > 89) {
    print("Excellent");
} else {
    if (score > 69) {
        print("Good");
    } else {
        print("Keep Practicing");
    }
}
```

## 18. Mathematical Expression

```js
let a = 10;
let b = 5;
let c = 2;

let result = a + b * c;

print(result);
```

## 19. Comments

Use `#` to write single-line comments.

```js
# This is a comment

let name = "SatisScript";

# Display the language name
print(name);
```

## 20. Combining Variables, Conditions, and Loops

A simple program combining multiple language features.

```js
let number = 1;
let total = 0;

for (; number < 11;) {
    if (number > 5) {
        total = total + number;
    }

    number = number + 1;
}

print(f"Total: ${total}");
```

## Try It Yourself

You can experiment with these examples by saving them in `.ss` files and running them through the SatisScript CLI.

```bash
npm start -- run sample.ss
```

Modify the values, change conditions, and experiment with different expressions to understand how SatisScript works.

---

**Small Language. Big Possibilities.**