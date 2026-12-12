
const int GREEN_LED = 8;
const int RED_LED = 9;

void setup() {
  pinMode(GREEN_LED, OUTPUT);
  pinMode(RED_LED, OUTPUT);

  // Initially, both LEDs are OFF
  digitalWrite(GREEN_LED, LOW);
  digitalWrite(RED_LED, LOW);

  // Communication speed with React
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    char command = Serial.read();

    if (command == 'A') {
      // Accepted: Green ON, Red OFF
      digitalWrite(GREEN_LED, HIGH);
      digitalWrite(RED_LED, LOW);
    }
    else if (command == 'R') {
      // Rejected: Red ON, Green OFF
      digitalWrite(GREEN_LED, LOW);
      digitalWrite(RED_LED, HIGH);
    }
    else if (command == 'X') {
      // Reset: Both LEDs OFF
      digitalWrite(GREEN_LED, LOW);
      digitalWrite(RED_LED, LOW);
    }
  }
}
