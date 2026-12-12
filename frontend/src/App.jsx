import { useState, useEffect, useRef } from "react";
import { checkDFA } from "./dfa";
import {
  connectArduino,
  disconnectArduino,
  sendArduinoCommand,
} from "./serial";

const PRIMARY = "#AB7083";
const HOVER = "#956477";

const transitions = {
  q0: { 0: "q1", 1: "q0" },
  q1: { 0: "q1", 1: "q2" },
  q2: { 0: "q1", 1: "q0" },
};

function generateTrace(input) {
  let currentState = "q0";

  const history = [{ state: "q0", symbol: null, from: null }];

  for (const symbol of input) {
    const nextState = transitions[currentState][symbol];

    history.push({
      state: nextState,
      symbol,
      from: currentState,
    });

    currentState = nextState;
  }

  return history;
}

function DFAVisualization({
  currentState,
  activeFrom,
  activeSymbol,
  input,
  stepIndex,
}) {
  const active = (from, symbol) =>
    activeFrom === from && activeSymbol === symbol;

  const pathStyle = (from, symbol) => ({
    stroke: active(from, symbol) ? PRIMARY : "#B8B3B5",
    strokeWidth: active(from, symbol) ? 4 : 2,
    fill: "none",
    strokeLinecap: "round",
    markerEnd: "url(#arrow)",
  });

  const stateStyle = (state) => ({
    fill: currentState === state ? PRIMARY : "#FFFFFF",
    stroke: currentState === state ? PRIMARY : "#777777",
    strokeWidth: 3,
  });

  return (
    <div className="w-full">
      <h2 className="text-lg md:text-xl font-semibold text-[#292929] text-center mb-2">
        DFA State Diagram
      </h2>

      <p className="text-sm text-gray-500 text-center mb-3">
        Recognizing binary strings ending in 01
      </p>

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 520 340" className="w-full min-w-[300px]">
          <defs>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L8,3 z" fill={PRIMARY} />
            </marker>
          </defs>

          {/* Start arrow */}
          <path
            d="M12 150 L53 150"
            stroke="#777777"
            strokeWidth="2"
            fill="none"
            markerEnd="url(#arrow)"
          />

          {/* q0 to q1: 0 */}
          <path d="M115 150 L235 150" style={pathStyle("q0", "0")} />
          <text
            x="175"
            y="137"
            textAnchor="middle"
            fill="#292929"
            fontSize="17"
          >
            0
          </text>

          {/* q1 to q2: 1 */}
          <path d="M285 150 L405 150" style={pathStyle("q1", "1")} />
          <text
            x="345"
            y="137"
            textAnchor="middle"
            fill="#292929"
            fontSize="17"
          >
            1
          </text>

          {/* q0 loop: 1 */}
          <path
            d="M75 125 C25 35 175 35 125 125"
            style={pathStyle("q0", "1")}
          />
          <text x="100" y="65" textAnchor="middle" fill="#292929" fontSize="17">
            1
          </text>

          {/* q1 loop: 0 */}
          <path
            d="M245 125 C195 35 345 35 295 125"
            style={pathStyle("q1", "0")}
          />
          <text x="270" y="65" textAnchor="middle" fill="#292929" fontSize="17">
            0
          </text>

          {/* q2 to q1: 0 */}
          <path
            d="M405 180 C380 270 310 270 285 180"
            style={pathStyle("q2", "0")}
          />
          <text
            x="345"
            y="250"
            textAnchor="middle"
            fill="#292929"
            fontSize="17"
          >
            0
          </text>

          {/* q2 to q0: 1 */}
          <path
            d="M405 190 C340 325 180 325 95 190"
            style={pathStyle("q2", "1")}
          />
          <text
            x="250"
            y="310"
            textAnchor="middle"
            fill="#292929"
            fontSize="17"
          >
            1
          </text>

          {/* q0 */}
          <circle cx="90" cy="150" r="29" style={stateStyle("q0")} />
          <text
            x="90"
            y="156"
            textAnchor="middle"
            fontSize="17"
            fontWeight="bold"
            fill={currentState === "q0" ? "white" : "#292929"}
          >
            q0
          </text>

          {/* q1 */}
          <circle cx="260" cy="150" r="29" style={stateStyle("q1")} />
          <text
            x="260"
            y="156"
            textAnchor="middle"
            fontSize="17"
            fontWeight="bold"
            fill={currentState === "q1" ? "white" : "#292929"}
          >
            q1
          </text>

          {/* q2 accepting state */}
          <circle cx="430" cy="150" r="32" style={stateStyle("q2")} />
          <circle
            cx="430"
            cy="150"
            r="25"
            fill="none"
            stroke={currentState === "q2" ? "white" : "#777777"}
            strokeWidth="1.5"
          />
          <text
            x="430"
            y="156"
            textAnchor="middle"
            fontSize="17"
            fontWeight="bold"
            fill={currentState === "q2" ? "white" : "#292929"}
          >
            q2
          </text>

          {/* State descriptions */}
          <text x="90" y="205" textAnchor="middle" fontSize="12" fill="#666">
            Start
          </text>
          <text x="430" y="205" textAnchor="middle" fontSize="12" fill="#666">
            Accept
          </text>
        </svg>
      </div>

      {/* Input processing */}
      <div className="mt-3">
        <p className="text-sm font-semibold text-[#292929] mb-2">
          Input Processing
        </p>

        <div className="flex flex-wrap gap-2">
          {input.split("").map((digit, index) => (
            <span
              key={index}
              className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold border transition-all duration-300 ${
                index < stepIndex
                  ? "bg-[#AB7083] text-white border-[#AB7083]"
                  : index === stepIndex
                    ? "bg-[#E9D7DC] text-[#6F4653] border-[#AB7083] scale-110"
                    : "bg-white text-gray-500 border-gray-300"
              }`}
            >
              {digit}
            </span>
          ))}
        </div>
      </div>

      {/* Current state */}
      <div className="mt-3 bg-[#F1ECEE] rounded-xl p-3">
        <p className="text-sm text-gray-600">Current State</p>
        <p className="text-xl font-bold text-[#AB7083] mt-1">{currentState}</p>
        <p className="text-xs text-gray-500 mt-1">
          Processed: {stepIndex} / {input.length} digits
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-600">
        <span>● Current state</span>
        <span>◎ Accepting state</span>
        <span>→ Transition direction</span>
      </div>
    </div>
  );
}

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [trace, setTrace] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Prevent duplicate Arduino commands
  const commandSent = useRef(false);

  // Arduino connection states
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);

  // Connect Arduino
  async function handleConnect() {
    try {
      setIsConnecting(true);
      setConnectionError("");

      await connectArduino();

      setIsConnected(true);
    } catch (error) {
      if (error.name === "NotFoundError") {
        setConnectionError("No device selected. Please select your Arduino.");
      } else {
        setConnectionError(error.message || "Connection failed.");
      }
    } finally {
      setIsConnecting(false);
    }
  }

  // Disconnect Arduino
  async function handleDisconnect() {
    try {
      await disconnectArduino();
      setIsConnected(false);
      setConnectionError("");
    } catch (error) {
      setConnectionError(error.message || "Disconnection failed.");
    }
  }

  // Animate one digit at a time
  useEffect(() => {
    if (!isAnimating || trace.length === 0) return;

    if (stepIndex >= trace.length - 1) {
      const output = checkDFA(input);

      setResult(output);
      setIsAnimating(false);

      // Send Arduino command only once
      if (!commandSent.current) {
        commandSent.current = true;

        if (isConnected) {
          sendArduinoCommand(output.accepted ? "A" : "R").catch(
            async (error) => {
              setConnectionError(
                error.message || "Failed to send Arduino command.",
              );

              try {
                await disconnectArduino();
              } catch {
                // Ignore cleanup errors
              }

              setIsConnected(false);
            },
          );
        }
      }

      return;
    }

    const timer = setTimeout(() => {
      setStepIndex((previous) => previous + 1);
    }, 800);

    return () => clearTimeout(timer);
  }, [isAnimating, stepIndex, trace, input, isConnected]);

  // Check binary string
  function handleCheck() {
    if (input.length === 0) {
      setResult({
        accepted: false,
        message: "Please enter a binary string.",
      });
      setTrace([]);
      return;
    }

    if (!/^[01]+$/.test(input)) {
      setResult({
        accepted: false,
        message: "Invalid input! Only 0 and 1 are allowed.",
      });
      setTrace([]);
      return;
    }

    commandSent.current = false;

    setResult(null);
    setTrace(generateTrace(input));
    setStepIndex(0);
    setIsAnimating(true);
  }

  // Reset application and Arduino LEDs
  function handleReset() {
    if (isConnected) {
      sendArduinoCommand("X").catch(async (error) => {
        setConnectionError(error.message || "Failed to reset Arduino LEDs.");

        try {
          await disconnectArduino();
        } catch {
          // Ignore cleanup errors
        }

        setIsConnected(false);
      });
    }

    commandSent.current = false;

    setInput("");
    setResult(null);
    setTrace([]);
    setStepIndex(0);
    setIsAnimating(false);
  }

  const currentState = trace.length > 0 ? trace[stepIndex].state : "q0";
  const activeStep = trace.length > 1 ? trace[stepIndex] : null;

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-3 md:p-5"
      style={{ backgroundImage: "url('/background.webp')" }}
    >
      {/* Main card */}
      <div className="w-full max-w-5xl bg-[#F7F6F8] rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left side */}
        <div className="p-5 md:p-7 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-[#292929] mb-2">
              DFA Recognizer
            </h1>

            <p className="text-gray-500 text-sm leading-relaxed">
              Welcome! Enter a binary string and watch the Deterministic Finite
              Automaton process it.
            </p>
          </div>

          {/* Arduino Connection */}
          <div className="mb-5">
            <button
              onClick={isConnected ? handleDisconnect : handleConnect}
              disabled={isConnecting}
              className={`w-full py-2 px-4 rounded-lg font-medium transition cursor-pointer ${
                isConnected
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-[#AB7083] text-white hover:bg-[#956477]"
              } disabled:opacity-50`}
            >
              {isConnecting
                ? "Connecting..."
                : isConnected
                  ? "Disconnect Arduino"
                  : "Connect Arduino"}
            </button>

            <p className="text-xs text-center mt-2 text-gray-500">
              {isConnected
                ? "Arduino connected successfully."
                : "Arduino is not connected."}
            </p>

            {connectionError && (
              <p className="text-xs text-red-600 text-center mt-2">
                {connectionError}
              </p>
            )}
          </div>

          {/* Input */}
          <div className="mb-4">
            <label className="block text-[#292929] text-sm font-semibold mb-2">
              Enter Binary String
            </label>

            <input
              type="text"
              value={input}
              disabled={isAnimating}
              onChange={(e) => {
                setInput(e.target.value);
                setResult(null);
                setTrace([]);
                setStepIndex(0);
              }}
              placeholder="Example: 10101"
              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-[#292929] placeholder:text-gray-400 outline-none focus:border-[#AB7083] focus:ring-2 focus:ring-[#AB7083]/20 transition disabled:opacity-60"
            />

            <p className="text-gray-400 text-xs mt-2">
              Only binary digits 0 and 1 are allowed.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <button
              onClick={handleCheck}
              disabled={isAnimating}
              className="flex-1 bg-[#AB7083] text-white py-3 px-5 rounded-lg cursor-pointer hover:bg-[#956477] transition shadow-md font-medium disabled:opacity-50"
            >
              {isAnimating ? "Processing..." : "Check String"}
            </button>

            <button
              onClick={handleReset}
              className="flex-1 border border-[#AB7083] text-[#AB7083] py-3 px-5 rounded-lg cursor-pointer hover:bg-[#AB7083]/10 transition font-medium"
            >
              Reset
            </button>
          </div>

          {/* Result */}
          {result && (
            <div
              className={`mt-5 p-4 rounded-xl border text-center ${
                result.message
                  ? "bg-[#F4E8EB] border-[#AB7083]"
                  : result.accepted
                    ? "bg-green-100 border-green-600"
                    : "bg-red-100 border-red-500"
              }`}
            >
              <h2 className="text-xl font-bold text-[#292929] mb-2">
                {result.message
                  ? "Invalid Input"
                  : result.accepted
                    ? "Accepted!"
                    : "Rejected!"}
              </h2>

              <p className="text-gray-600 text-sm">
                {result.message ||
                  (result.accepted
                    ? "The string ends with 01."
                    : "The string does not end with 01.")}
              </p>

              {result.finalState && (
                <p className="text-gray-500 text-sm mt-2">
                  Final State: {result.finalState}
                </p>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-gray-200 mt-6 pt-4">
            <p className="text-gray-500 text-xs text-center">
              DFA Rule: Accept all binary strings ending in 01.
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="bg-[#F0EAEC] p-4 md:p-5 flex items-center justify-center">
          <div className="w-full bg-white rounded-2xl shadow-sm p-3 md:p-4">
            <DFAVisualization
              currentState={currentState}
              activeFrom={activeStep?.from}
              activeSymbol={activeStep?.symbol}
              input={input}
              stepIndex={stepIndex}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
