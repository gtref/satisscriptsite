---
title: Vscode-extension
description: SatisScript (SS) is a small, statically typed scripting language and interpreter written in TypeScript. 
---

# Visual Studio Code Extension

SatisScript provides a Visual Studio Code extension for working with `.ss` source files.

The extension is intended to provide editor support for SatisScript development.

## 1. File Extension

SatisScript source files use the `.ss` extension.

Example:

```text
hello.ss
```

## 2. Writing SatisScript Code

Create a file with the `.ss` extension and write your SatisScript program.

Example:

```javascript
let name = "SatisScript";
let version = 1;

print(f"Welcome to ${name} v${version}!");
```

## 3. ## Install the Extension

The SatisScript extension for Visual Studio Code is available on the Visual Studio Marketplace.

[Install SatisScript for VS Code](https://marketplace.visualstudio.com/items?itemName=gtref.satisscript-vscode)

The extension provides support for working with `.ss` files in Visual Studio Code.

## 4. Running Your Programs

The extension and interpreter serve different purposes. To execute a SatisScript source file, use the project's CLI:

```bash
npm start -- run hello.ss
```

---

**SatisScript** — Small Language. Big Possibilities.