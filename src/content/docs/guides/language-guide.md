---
title: Language-guide
description: SatisScript (SS) is a small, statically typed scripting language and interpreter written in TypeScript. 
---

# Language Guide

This guide introduces the syntax, expressions, and programming constructs supported by SatisScript.

SatisScript provides familiar programming concepts through a simple scripting syntax.

## 1. Comments

SatisScript supports single-line comments using the `#` character.

A comment continues from `#` to the end of the line.

```javascript
# This is a comment

let answer = 42; # Inline comment

print(answer);
```

## 2. Variables

Variables are declared using the `let` and `const` keywords. Both require an initial value.

### let

The `let` keyword declares a mutable variable that can be reassigned.

```javascript
let name = "SatisScript";

name = "SS";

print(name);
```

### const

The `const` keyword declares a binding that cannot be reassigned.

```javascript
const count = 5;

print(count);
```

**Variable Rules:**

- Every declaration requires an initial value.
- `let` variables can be reassigned.
- `const` bindings cannot be reassigned.
- A variable cannot be declared twice within the same scope.
- Referencing an undefined variable produces a runtime error.
- Reassigning a constant produces a runtime error.

## 3. Data Types

SatisScript currently supports three basic value types.

| Type | Description | Example |
|---|---|---|
| Number | Numeric values | `42` |
| String | Text values | `"Hello"` |
| Boolean | Logical values | `true`, `false` |

### Boolean Values

Boolean literals are represented using `true` and `false`.

```javascript
let isReady = true;
let isFinished = false;

print(isReady);
print(isFinished);
```

Boolean values can also be used directly in conditions:

```javascript
let isActive = true;

if (isActive) {
    print("Active");
} else {
    print("Inactive");
}
```

Comparison expressions also produce boolean values:

```javascript
let result = 10 > 5;

print(result);
```

## 4. Printing

The `print()` statement displays values and expressions.

### Printing Strings

```javascript
print("Hello!");
```

### Printing Expressions

```javascript
print(10 + 5);
```

### F-String Interpolation

SatisScript supports f-strings for embedding variable values inside strings.

Use the `f` prefix and `${variable}` syntax.

```javascript
let name = "SatisScript";
let version = 1;

print(f"Welcome to ${name} v${version}!");
```

**Output:**

```text
Welcome to SatisScript v1!
```

Currently, interpolation supports variable names inside `${...}`. Referenced variables must be defined when the f-string is evaluated.

## 5. Arithmetic Operations

SatisScript supports standard numeric arithmetic.

| Operator | Operation | Example |
|---|---|---|
| `+` | Addition | `10 + 5` |
| `-` | Subtraction | `10 - 5` |
| `*` | Multiplication | `10 * 5` |
| `/` | Division | `10 / 5` |

### Example

```javascript
let result = (10 + 5) * 2;

print(result);
```

SatisScript respects standard operator precedence and supports parentheses for controlling evaluation order.

**Runtime Restrictions:**

- Division by zero produces a runtime error.
- Arithmetic operations on non-number values produce runtime errors.

## 6. Comparison Operators

Comparison operators compare values and return boolean results.

| Operator | Description | Example |
|---|---|---|
| `<` | Less than | `3 < 4` |
| `>` | Greater than | `5 > 2` |
| `==` | Equality | `10 == 10` |

### Example

```javascript
let smaller = 3 < 4;
let equal = 10 == 10;

print(smaller);
print(equal);
```

Equality comparisons use strict value comparison.

## 7. Conditional Statements

SatisScript supports `if` and `else` blocks for conditional execution.

Conditions must evaluate to boolean values.

### Syntax

```javascript
if (condition) {
    # Statements
} else {
    # Alternative statements
}
```

### Example

```javascript
let score = 8;

if (score > 5) {
    print("Passed");
} else {
    print("Try again");
}
```

The `if` block executes when the condition evaluates to `true`. Otherwise, the `else` block executes.

## 8. Loops

SatisScript supports condition-based `for` loops.

The loop body repeats while the specified condition evaluates to `true`.

### Syntax

```javascript
for (condition) {
    # Statements
}
```

### Example

```javascript
let i = 0;

for (i < 5) {
    print(i);
    i = i + 1;
}
```

**Output:**

```text
0
1
2
3
4
```

Update loop variables inside the loop body when necessary to ensure that the condition eventually becomes `false`.

For example, a condition such as `i > 4` is false when `i` starts at `0`, so the loop body will not execute.

## 9. Complete Example

The following program demonstrates variable declaration, comparison, conditional execution, and printing.

```javascript
let a = 5;

if (a > 4) {
    print("HI");
} else {
    print("SYKE");
}
```

**Output:**

```text
HI
```

## Language Overview

| Feature | Support |
|---|---|
| Numbers | Yes |
| Strings | Yes |
| Booleans | Yes |
| Variables | `let`, `const` |
| Arithmetic | `+`, `-`, `*`, `/` |
| Comparisons | `<`, `>`, `==` |
| Conditionals | `if`, `else` |
| Loops | Condition-based `for` |
| Output | `print()` |
| Comments | `#` |
| String interpolation | F-strings |

---

