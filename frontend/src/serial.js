
let port = null;
let writer = null;

// Connect to Arduino
export async function connectArduino() {
  if (!("serial" in navigator)) {
    throw new Error(
      "Web Serial is not supported. Please use Chrome or Edge."
    );
  }

  port = await navigator.serial.requestPort();

  await port.open({ baudRate: 9600 });

  writer = port.writable.getWriter();

  return true;
}

// Send a command to Arduino
export async function sendArduinoCommand(command) {
  if (!writer) {
    throw new Error("Arduino is not connected.");
  }

  const encoder = new TextEncoder();

  await writer.write(encoder.encode(command));
}

// Disconnect Arduino
export async function disconnectArduino() {
  if (writer) {
    writer.releaseLock();
    writer = null;
  }

  if (port) {
    await port.close();
    port = null;
  }
}
