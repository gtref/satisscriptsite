---
title: Installation
description: SatisScript (SS) is a small, statically typed scripting language and interpreter written in TypeScript. 
---

# Installation

This guide explains how to install SatisScript and configure the project on your local machine.

If you don't want to download the source please go to the section `Optional: VS Code extention`

## Prerequisites

Before installing SatisScript, make sure the following tools are installed:

- [Node.js](https://nodejs.org/) — JavaScript runtime.
- npm — Node Package Manager.

## Clone the Repository

Clone the official SatisScript repository using Git:

```bash
git clone https://github.com/SatisCorprperation/SatisScript.git
```

## Navigate to the Project

Move into the cloned repository directory:

```bash
cd SatisScript
```

## Install Dependencies

Install the required project dependencies using npm:

```bash
npm install
```

npm will download and install the dependencies specified by the project.

## Verify Installation

Run the included sample program to verify that SatisScript is working:

```bash
npm start -- run sample.ss
```

**Expected Output:**

```text
HI
```

If the sample program executes successfully, your SatisScript environment is ready.

## Running SatisScript Scripts

To execute any `.ss` source file, use:

```bash
npm start -- run path/to/script.ss
```

Replace `path/to/script.ss` with the location of your source file.

## Troubleshooting

**Node.js or npm not found**

Make sure Node.js is installed and available in your system's PATH.

**Dependencies not installed**

Run the following command from the project directory:

```bash
npm install
```

**Script execution issues**

Verify that the source file exists and uses the `.ss` extension.

## Optional: VS Code extention
If you want to skip these steps you can download our Visual Studio Code Extension [From this link](https://marketplace.visualstudio.com/items?itemName=gtref.satisscript-vscode)

## Next Step

Continue to the [Language Guide] to explore SatisScript syntax, variables, data types, operators, conditionals, and loops.

---

**Repository:** [SatisScript on GitHub](https://github.com/SatisCorprperation/SatisScript)
