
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
    }
    else if (currentState === "q1") {
      currentState = symbol === "0" ? "q1" : "q2";
    }
    else if (currentState === "q2") {
      currentState = symbol === "0" ? "q1" : "q0";
    }
  }

  return {
    accepted: currentState === "q2",
    finalState: currentState
  };
}
