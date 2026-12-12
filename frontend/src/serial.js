
let port = null;
let writer = null;

// Connect to Arduino
export async function connectArduino() {
  if (!("serial" in navigator)) {
    throw new Error(
      "Web Serial is not supported. Please use Chrome or Edge."
    );
  }

  if (port) {
    throw new Error("Arduino is already connected.");
  }

  port = await navigator.serial.requestPort();

  try {
    await port.open({ baudRate: 9600 });
    writer = port.writable.getWriter();
    return true;
  } catch (error) {
    port = null;
    throw error;
  }
}

// Send a command to Arduino
export async function sendArduinoCommand(command) {
  if (!writer) {
    throw new Error("Arduino is not connected.");
  }

  if (!["A", "R", "X"].includes(command)) {
    throw new Error("Invalid Arduino command.");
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
