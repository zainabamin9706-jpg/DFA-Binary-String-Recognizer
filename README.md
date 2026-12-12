# DFA-Based Binary String Recognizer

A DFA-based application that recognizes binary strings ending in `01`.

## Project Overview

This project uses a Deterministic Finite Automaton (DFA) to determine whether a binary string ends with `01`.

The application is developed using React and JavaScript. It provides an interactive DFA visualization, animated state transitions, input validation, and Arduino serial communication support.

## Language

L = { w ∈ {0,1}\* | w ends with 01 }

## DFA States

- **q0:** Initial state.
- **q1:** The latest processed symbol is 0.
- **q2:** Accepting state; the processed string ends with 01.

## Features

- Binary string input.
- Input validation (only 0 and 1).
- DFA state visualization.
- Animated state transitions.
- Accepted and rejected results.
- Reset functionality.
- Arduino serial communication support.

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Tailwind CSS
- Web Serial API
- Arduino Uno

## Arduino Communication

| Command | Meaning  |
| ------- | -------- |
| A       | Accepted |
| R       | Rejected |
| X       | Reset    |

**Baud Rate:** 9600

## How to Run

1. Install Node.js.
2. Clone this repository:

```bash
git clone https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer.git
```

3. Open the project folder:

```bash
cd DFA-Binary-String-Recognizer/frontend
```

4. Install dependencies:

```bash
npm install
```

5. Start the application:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

## Project Structure

- `frontend/` – React application and DFA logic.
- `hardware/` – Arduino sketch and circuit details.
- `documentation/` – Complete project handover guide.

## Documentation

For complete project details, architecture, DFA explanation, communication protocol, and continuation instructions, see:

`documentation/PROJECT_HANDOVER.md`

## Project Repository

[GitHub Repository](https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer)

## Academic Project

Theory of Automata (TOA)
