THEORY OF AUTOMATA GROUP PROJECT
COMPLETE PROJECT HANDOVER & CONTINUATION GUIDE
Project Name: DFA-Based Binary String Recognizer
Project Topic: Recognition of Binary Strings Ending in 01
Technology: React, JavaScript, Vite, Tailwind CSS, Arduino Uno
GitHub Repository: https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer

---

PART 1 — PROJECT OVERVIEW
1.1 What is our project?
Our project is a DFA-based Binary String Recognizer.
It is designed to recognize binary strings that end with 01.
A user enters a binary string containing only 0s and 1s into a web application. The application processes the string using a Deterministic Finite Automaton (DFA).
The application then displays whether the string is:
• Accepted: The string ends with 01.
• Rejected: The string does not end with 01.
• Invalid: The string contains characters other than 0 and 1.
We are also integrating Arduino hardware with the application.
Two LEDs represent the result:
• Green LED: The string is accepted.
• Red LED: The string is rejected.
• Both LEDs OFF: The application has been reset.
The purpose is to demonstrate how a theoretical concept from Theory of Automata can be implemented in a practical software and hardware-based system.
1.2 Main objectives

1. Implement a DFA that recognizes binary strings ending in 01.
2. Develop a user-friendly web application.
3. Visually demonstrate DFA state transitions.
4. Validate user input.
5. Connect the web application to Arduino using serial communication.
6. Display acceptance and rejection through physical LEDs.
7. Demonstrate a real-world application of finite automata.
   1.3 How the complete system works
   The intended workflow is:
8. User opens the web application.
9. User connects Arduino using the Connect Arduino button.
10. User enters a binary string.
11. User clicks Check String.
12. React validates the input.
13. The DFA processes each character.
14. The application animates the state transitions.
15. The final result is displayed.
16. React sends the appropriate command to Arduino.
17. Arduino controls the corresponding LED.
    The Arduino does not independently decide whether a string is accepted. The React application performs the DFA calculation and sends the result to Arduino.
    This separation is important and must be preserved.

---

PART 2 — DFA THEORY AND LOGIC
2.1 Language definition
Our language is:
L = { w ∈ {0,1}\* | w ends with 01 }
In simple words:
The language contains all binary strings whose last two characters are 01.
Examples:
Accepted:
• 01
• 101
• 1101
• 001
• 0001
Rejected:
• 10
• 111
• 100
• 110
• 00
Invalid:
• 012
• 10a1
• 1@01
Empty input is also not processed. The application asks the user to enter a string.
2.2 DFA states
Our DFA has three states:
q0 — Initial State
• It is the starting state.
• It represents that the currently processed string does not have a useful unfinished ending of 0.
q1 — Intermediate State
• It means the latest input symbol is 0.
• The machine is waiting to see whether the next symbol is 1.
q2 — Final/Accepting State
• It means the processed string currently ends in 01.
• It is the accepting state.
2.3 Transition table
Current State Input 0 Input 1
→ q0 q1 q0
q1 q1 q2

- q2 q1 q0
  Symbols:
  • → means initial state.
  •
  o means accepting state.
  2.4 How the DFA works
  Example: Input = 101
  Start at q0.
  Step Input Current State Next State
  Start - - q0
  1 1 q0 q0
  2 0 q0 q1
  3 1 q1 q2
  Final state = q2.
  Therefore, the string is ACCEPTED.
  Example: Input = 100
  Step Input Current State Next State
  Start - - q0
  1 1 q0 q0
  2 0 q0 q1
  3 0 q1 q1
  Final state = q1.
  Therefore, the string is REJECTED.
  2.5 Important DFA rule
  The machine accepts a string only if its final state after processing all input symbols is q2.
  Do not change the transition table or acceptance condition without checking the entire DFA implementation.

---

PART 3 — TEAM RESPONSIBILITIES
Our group has three members.
Member 1 — Software Development and Integration
Member 1 is responsible for the software application and its communication with Arduino.
Work completed so far:
• React application setup.
• User interface design.
• DFA logic.
• String validation.
• DFA transition animation.
• Arduino serial communication module.
• Connect/disconnect functionality.
• Reset functionality.
• Arduino sketch preparation.
• GitHub repository creation and initial uploads.
• Circuit connection documentation.
Remaining Member 1 work:
• Complete the circuit design documentation.
• Finalize and organize the project files.
• Prepare a complete software handover.
• Maintain the GitHub repository.
Member 2 — Hardware Development
Member 2 is responsible for the physical hardware side of the project.
The hardware work includes:
• Arduino Uno setup.
• LED circuit construction.
• Wiring and component arrangement.
• Arduino code review.
• Hardware-side serial communication.
• Understanding and following the existing communication protocol.
• Coordinating hardware integration with the existing React application.
Important: Member 2 must understand the existing software before changing any communication-related code.
The Arduino command protocol and pin assignments are already defined in this document.
Member 3 — Documentation, Testing and Presentation
Member 3 is responsible for organizing the academic project documentation and presentation.
Suggested responsibilities:
• Project introduction.
• Problem statement.
• Objectives.
• Theory of DFA.
• DFA transition table and state diagram.
• System architecture.
• Software and hardware descriptions.
• Circuit diagram.
• Testing methodology and test cases.
• Results and discussion.
• Limitations and future improvements.
• Conclusion.
• Presentation and viva preparation.
Member 3 should use the actual implemented project rather than describing features that do not exist.

---

PART 4 — SOFTWARE TECHNOLOGIES
Our application uses:
Technology Purpose
React Building the user interface
JavaScript DFA logic and application functionality
Vite Development server and project tooling
Tailwind CSS Styling
CSS Additional interface styling
Web Serial API Browser-to-Arduino communication
Arduino C++ Controlling LEDs
4.1 Development environment
The project was developed on Windows using VS Code and PowerShell.
Installed tools and versions recorded during development:
• Node.js: v26.15.0
• npm: 11.21.3
• Git: 2.55.0.windows.5
• Vite: v8.4.2
• Tailwind CSS: v4.3.5
4.2 Browser requirements
Web Serial API is used for communication between React and Arduino.
Use a supported browser such as Google Chrome or Microsoft Edge.
The application is run through the local Vite development server.

---

PART 5 — PROJECT DEVELOPMENT HISTORY
This section explains what has already been developed and the decisions that were made.
5.1 Initial setup
The project was created inside:
C:\Users\hp\TOA-Project
A React application was created using Vite.
The frontend project is located inside:
C:\Users\hp\TOA-Project\frontend
The Vite React application was created with:
npm create vite@latest frontend -- --template react
Tailwind CSS was installed using:
npm install tailwindcss @tailwindcss/vite
The Vite configuration was updated to use the React and Tailwind plugins.
Tailwind CSS was imported into the main stylesheet.
5.2 User interface
The application includes:
• Project heading.
• Binary input field.
• Check String button.
• Reset button.
• Arduino Connect/Disconnect controls.
• Result display.
• DFA visualization.
• Animated state transitions.
The UI was customized with a background image and a soft color scheme.
Recorded styling choices:
• Main accent: #AB7083
• Hover color: #956477
• Card background: #F7F6F8
• Right panel background: #F0EAEC
• Background image: /background.webp
The existing interface was tested and approved by Member 1.
Do not redesign the UI unnecessarily.
5.3 DFA implementation
The DFA logic is stored in:
frontend/src/dfa.js
The current DFA logic is:
export function checkDFA(input) {
let currentState = "q0";
for (let symbol of input) {
if (symbol !== "0" && symbol !== "1") {
return {
accepted: false,
message: "Invalid input! Only 0 and 1 are allowed."
};
}
if (currentState === "q0") {
currentState = symbol === "0" ? "q1" : "q0";
} else if (currentState === "q1") {
currentState = symbol === "0" ? "q1" : "q2";
} else if (currentState === "q2") {
currentState = symbol === "0" ? "q1" : "q0";
}
}
return {
accepted: currentState === "q2",
finalState: currentState
};
}
This function processes the string symbol by symbol and returns the final result.
5.4 DFA animation
The main React file is:
frontend/src/App.jsx
The application contains a transition visualization.
It uses the DFA transition logic to display the movement between states.
The application also shows the current state and the number of processed symbols.
The animation is designed to make the DFA easier to understand during a class demonstration.
5.5 Arduino serial communication
The communication module is:
frontend/src/serial.js
It contains three main functions:
connectArduino()
• Checks whether Web Serial is supported.
• Requests access to the selected serial device.
• Opens the serial connection at 9600 baud.
• Creates a writer for sending commands.
sendArduinoCommand(command)
• Checks whether Arduino is connected.
• Allows only A, R and X.
• Sends the selected character through serial communication.
disconnectArduino()
• Releases the writer lock.
• Closes the serial port.
• Clears the connection references.
The React application controls the acceptance result. Arduino only receives the command and controls the LEDs.

---

PART 6 — ARDUINO COMMUNICATION PROTOCOL
This is one of the most important sections of the project.
The React application and Arduino must use exactly the same communication protocol.
6.1 Fixed commands
Command Meaning Green LED Red LED
A Accepted ON OFF
R Rejected OFF ON
X Reset OFF OFF
6.2 Communication settings
• Baud rate: 9600
• Communication method: Serial
• Data sent: One character
• Newline: Not required
Examples:
If React accepts 101, it sends:
A
If React rejects 100, it sends:
R
If the user resets the application, it sends:
X
6.3 Rules that must never be changed casually

1. Do not change the command letters.
2. Do not change the baud rate on only one side.
3. Do not make Arduino independently calculate DFA acceptance.
4. Do not send A or R for empty or invalid input.
5. Reset should send X when connected.
6. Send only the intended command character, without an added newline.
7. Keep React as the main decision-making component.
   If any protocol change becomes necessary, update both sides together and verify compatibility.

---

PART 7 — ARDUINO CODE
The Arduino program is saved at:
hardware/arduino.ino
Current code:
const int GREEN_LED = 8;
const int RED_LED = 9;
void setup() {
pinMode(GREEN_LED, OUTPUT);
pinMode(RED_LED, OUTPUT);
digitalWrite(GREEN_LED, LOW);
digitalWrite(RED_LED, LOW);
Serial.begin(9600);
}
void loop() {
if (Serial.available() > 0) {
char command = Serial.read();
if (command == 'A') {
digitalWrite(GREEN_LED, HIGH);
digitalWrite(RED_LED, LOW);
}
else if (command == 'R') {
digitalWrite(GREEN_LED, LOW);
digitalWrite(RED_LED, HIGH);
}
else if (command == 'X') {
digitalWrite(GREEN_LED, LOW);
digitalWrite(RED_LED, LOW);
}
}
}
7.1 Pin assignments
Arduino pin Purpose
Digital 8 Green LED
Digital 9 Red LED
GND Common ground
Each LED must have its own current-limiting resistor.
The resistor can be 220Ω or 330Ω.
The LED's long leg is its anode (+), and its short leg is its cathode (-).
The intended connections are:
• Pin 8 → resistor → Green LED anode.
• Green LED cathode → GND.
• Pin 9 → resistor → Red LED anode.
• Red LED cathode → GND.

---

PART 8 — COMPLETE PROJECT FOLDER STRUCTURE
The main project directory is:
C:\Users\hp\TOA-Project
The current structure is:
TOA-Project/
│
├── frontend/
│ ├── public/
│ │ ├── background.webp
│ │ └── Purple gradient.jfif
│ │
│ ├── src/
│ │ ├── App.jsx
│ │ ├── App.css
│ │ ├── dfa.js
│ │ ├── serial.js
│ │ ├── index.css
│ │ └── main.jsx
│ │
│ ├── package.json
│ ├── package-lock.json
│ ├── vite.config.js
│ └── index.html
│
├── hardware/
│ ├── arduino.ino
│ │
│ └── diagrams/
│ └── circuit-details.md
│
├── .gitignore
├── package.json
└── package-lock.json
Note: The repository also contains some standard Vite assets and configuration files not listed above. Do not delete them without checking their purpose.
A separate documentation folder can be added later for the final academic report and presentation.

---

PART 9 — RUNNING THE SOFTWARE
To start the application:

1. Open VS Code.
2. Open the main TOA-Project folder.
3. Open Terminal → New Terminal.
4. Run:
   cd C:\Users\hp\TOA-Project\frontend
5. Start the application:
   npm run dev
6. Open the local URL displayed by Vite in your browser.
   IMPORTANT:
   Run npm run dev inside the frontend folder, not the main TOA-Project folder.
   An earlier issue occurred because npm run dev was executed from the root folder, where the expected dev script was not available.
   The correct working directory is:
   C:\Users\hp\TOA-Project\frontend

---

PART 10 — INPUT VALIDATION AND EXPECTED BEHAVIOUR
The following behaviour must be preserved.
Input Expected result
01 Accepted
101 Accepted
1101 Accepted
001 Accepted
10 Rejected
111 Rejected
100 Rejected
110 Rejected
012 Invalid input
10a1 Invalid input
Empty Ask user to enter a string
Important:
• Invalid input must not send A or R.
• Empty input must not send A or R.
• A valid accepted string sends A.
• A valid rejected string sends R.
• Reset sends X when connected.

---

PART 11 — GITHUB REPOSITORY
11.1 Repository information
GitHub username:
zainabamin9706-jpg
Repository:
DFA-Binary-String-Recognizer
Repository URL:
https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer
Visibility: Public.
11.2 GitHub work completed
The local project was initialized as a Git repository.
The main branch is:
main
The remote repository is named:
origin
The project was successfully pushed to GitHub.
An initial commit was created:
Initial project upload
The Arduino serial communication code was also committed.
The hardware files were later committed with:
Add Arduino code and circuit documentation
Latest recorded hardware upload commit:
316d839
The local Git repository was checked afterward.
The result was:
nothing to commit, working tree clean
This means there were no uncommitted local changes at the time of that check.
11.3 Updating GitHub in the future
Whenever you make changes:
Open the terminal in the main TOA-Project folder.
Run:
git status
Then:
git add .
Then:
git commit -m "Describe your changes"
Finally:
git push
Do not run Git commands from a different project folder.

---

PART 12 — CURRENT PROJECT STATUS
Completed work
• React project created.
• Vite configured.
• Tailwind CSS installed.
• User interface developed.
• Background image added.
• DFA logic implemented.
• Input validation implemented.
• DFA animation implemented.
• Arduino connection functionality implemented.
• Serial command functionality implemented.
• Connect/disconnect handling implemented.
• Reset functionality implemented.
• Arduino sketch written.
• Circuit connection documentation created.
• GitHub repository created.
• Project files uploaded to GitHub.
• Latest hardware documentation uploaded.
• Git status checked.
Work still being organized
• Final circuit design diagram.
• Complete project documentation.
• Team handover.
• Final presentation material.
• Remaining group-member deliverables.
The project is not being considered fully finished merely because the initial software is working. The final group submission must contain the complete required software, hardware and academic documentation.

---

PART 13 — IMPORTANT INSTRUCTIONS FOR MEMBER 2
This section is especially important.
Member 2 should not start by creating a new project or replacing the existing software.
The existing software has already been developed.
The first task is to understand the existing project.
13.1 Where should Member 2 start?
Follow this order:
Step 1: Open the GitHub repository
https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer
Step 2: Understand the project files
Start with these files:

1. frontend/src/dfa.js
2. frontend/src/App.jsx
3. frontend/src/serial.js
4. hardware/arduino.ino
5. hardware/diagrams/circuit-details.md
   Step 3: Understand the protocol
   Before changing any code, understand:
   • A means Accepted.
   • R means Rejected.
   • X means Reset.
   • Baud rate is 9600.
   • Green LED uses pin 8.
   • Red LED uses pin 9.
   Step 4: Understand the existing responsibilities
   React calculates the DFA result.
   Arduino receives the result and controls the LEDs.
   Do not move DFA decision-making into Arduino.
   Step 5: Continue from the existing implementation
   Member 2 should work with the existing repository and coordinate any changes that affect the React-Arduino interface.

---

PART 14 — CHATGPT CONTINUATION PROMPT FOR MEMBER 2
Member 2 can copy the following prompt and paste it into their own ChatGPT conversation.
They should also provide this complete handover document to their ChatGPT.
PROMPT FOR MEMBER 2
You are helping me continue an existing university Theory of Automata group project.
I am Member 2, responsible for the hardware side of the project.
I am providing you with the complete project handover document. Read it carefully before suggesting any changes.
PROJECT NAME:
DFA-Based Binary String Recognizer (Strings Ending in 01).
PROJECT REPOSITORY:
https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer
IMPORTANT:
The software application has already been developed by Member 1.
Do not start the project from scratch.
Do not create a new React application.
Do not replace existing files unnecessarily.
Do not change the DFA transition table.
Do not change the existing serial protocol.
EXISTING SOFTWARE:
• React
• JavaScript
• Vite
• Tailwind CSS
• Web Serial API
EXISTING FILES:
• frontend/src/App.jsx
• frontend/src/dfa.js
• frontend/src/serial.js
• hardware/arduino.ino
• hardware/diagrams/circuit-details.md
PROJECT DFA:
The application accepts binary strings ending in 01.
States:
• q0 = Initial state
• q1 = Intermediate state
• q2 = Accepting state
Transition table:
| State | 0 | 1 |
| q0 | q1 | q0 |
| q1 | q1 | q2 |
| q2 | q1 | q0 |
EXISTING HARDWARE COMMUNICATION PROTOCOL:
• A = Accepted: Green LED ON, Red LED OFF.
• R = Rejected: Green LED OFF, Red LED ON.
• X = Reset: Both LEDs OFF.
• Baud rate = 9600.
• Communication uses one character without a newline.
PIN ASSIGNMENTS:
• Green LED = Digital Pin 8.
• Red LED = Digital Pin 9.
• Both LED cathodes connect to GND.
• Each LED requires its own 220Ω or 330Ω resistor.
ARCHITECTURE:
React performs the DFA calculation.
React sends the final result to Arduino.
Arduino only controls the LEDs based on the received command.
Your responsibility is to continue the hardware-related work while respecting the existing software implementation.
HOW I WANT YOU TO HELP:

1. First explain the existing project to me in simple language.
2. Help me understand the existing Arduino sketch.
3. Review the existing hardware connection documentation.
4. Help me plan and organize the hardware work.
5. Explain the circuit connections step by step.
6. Explain how Arduino serial communication matches the React application.
7. Help me identify any problems or missing hardware-side requirements.
8. Help me prepare any additional hardware documentation required for the project.
   VERY IMPORTANT WORKING RULES:
   • Work one step at a time.
   • Explain what each component and code section does.
   • Do not assume I understand advanced Arduino concepts.
   • Never change existing files without first explaining why the change is necessary.
   • Before proposing changes to the serial protocol, explain the consequences and request agreement.
   • Preserve the existing React application.
   • Do not independently rewrite the DFA logic.
   • If you need information from a file, ask me to provide that file rather than guessing its contents.
   • Do not claim that hardware has been tested if it has not.
   • Keep the existing project structure organized.
   • Explain which files need updating whenever you propose a change.
   Start by explaining what has already been completed and then guide me through my next hardware-related task.
   Your goal is to continue the existing project safely, not rebuild it.

---

PART 15 — CHATGPT CONTINUATION PROMPT FOR MEMBER 3
Member 3 can use this prompt to work on the academic documentation.
You are helping me with an existing Theory of Automata group project.
I am Member 3, responsible for documentation, project explanation, test cases and presentation.
PROJECT:
DFA-Based Binary String Recognizer.
The project recognizes binary strings ending in 01.
The software uses React, JavaScript, Vite and Tailwind CSS.
The hardware uses Arduino Uno with two LEDs.
DFA:
• q0 = Initial state
• q1 = Intermediate state
• q2 = Final/accepting state
Transition table:
| State | 0 | 1 |
| q0 | q1 | q0 |
| q1 | q1 | q2 |
| q2 | q1 | q0 |
Serial commands:
• A = Accepted
• R = Rejected
• X = Reset
Baud rate = 9600.
Pin assignments:
• Green LED = Pin 8
• Red LED = Pin 9
The complete source code is available here:
https://github.com/zainabamin9706-jpg/DFA-Binary-String-Recognizer
I want you to help me prepare professional university project documentation and presentation.
Include:

1. Introduction.
2. Problem statement.
3. Objectives.
4. Theory of DFA.
5. Formal language definition.
6. DFA state descriptions.
7. Transition table.
8. State diagram.
9. System architecture.
10. Software implementation.
11. Hardware implementation.
12. Serial communication.
13. Circuit diagram.
14. Test cases.
15. Results and discussion.
16. Limitations.
17. Future improvements.
18. Conclusion.
19. Viva questions and answers.
    IMPORTANT:
    • Explain concepts in simple academic language.
    • Keep the report technically accurate.
    • Do not invent testing results.
    • Distinguish between implemented software and hardware that is only designed or prepared.
    • Do not claim features exist unless they are supported by the actual project.
    • Keep the report consistent with the existing code and project handover.
    • Ask for source files or screenshots when necessary.
    • Do not change the actual DFA or serial communication protocol.
    Start by explaining the project and suggesting a report structure.

---

PART 16 — IMPORTANT RULES FOR ALL TEAM MEMBERS AND THEIR CHATGPT ASSISTANTS
To prevent project confusion:

1. Always use the existing GitHub repository.
2. Do not create duplicate projects.
3. Do not change the DFA logic without group agreement.
4. Do not change serial commands independently.
5. Keep the folder structure organized.
6. Explain changes before making them.
7. Do not delete working code unnecessarily.
8. Keep software and hardware communication consistent.
9. Update the repository after agreed changes.
10. Clearly communicate which files have been modified.
    If a change affects multiple members, discuss it before implementing it.

---

PART 17 — FINAL PROJECT GOAL
Our final project should demonstrate a complete connection between Theory of Automata, software development and hardware.
The expected final demonstration is:

1. Open the React application.
2. Connect Arduino.
3. Enter a binary string.
4. Watch the DFA process each symbol.
5. Display the final accepted or rejected result.
6. Send the appropriate serial command.
7. Control the corresponding LED.
8. Reset the application and turn both LEDs OFF.
   The most important principle is that all three members are working on the same project, not three separate implementations.
   The existing software, DFA logic, serial protocol and hardware design must remain consistent throughout development.
   END OF PROJECT HANDOVER DOCUMENT
