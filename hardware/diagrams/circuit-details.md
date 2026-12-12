# Arduino Circuit Design

## Project

DFA-Based Binary String Recognizer (Strings Ending in 01)

## Components

- Arduino Uno
- 1 Green LED
- 1 Red LED
- 2 × 220Ω resistors (330Ω can also be used)
- Breadboard
- Jumper wires

## Pin Connections

| Arduino Pin   | Connection                          |
| ------------- | ----------------------------------- |
| Digital Pin 8 | Green LED through a resistor        |
| Digital Pin 9 | Red LED through a resistor          |
| GND           | Negative leg (cathode) of both LEDs |

## Working

- Accepted string: Green LED turns ON.
- Rejected string: Red LED turns ON.
- Reset: Both LEDs turn OFF.

## Serial Communication

- A = Accepted
- R = Rejected
- X = Reset
- Baud rate = 9600

Each LED must have its own current-limiting resistor.
