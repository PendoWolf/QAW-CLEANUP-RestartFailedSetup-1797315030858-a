import { init, shutdown } from "pendo-server-sdk";
import { createApp } from "./app.js";

// Pendo Agent Analytics for the Tripwise Assistant. Runs once, before the server starts. Set PENDO_DISABLED=true
// in the environment to turn it off.
init({
  apiKey: "5f96c0f8-1c91-4f49-a1c9-6047daed2ca8",
  agentId: "BBv-90hBr1hxKU8kL08fvASREBc",
  endpoint: "https://app.pendo-dev.pendo-dev.com",
  autoPatch: true,
});

const port = Number(process.env.PORT) || 3001;
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

createApp(corsOrigin).listen(port, () => {
  console.log(`Tripwise API on port ${port}, allowing ${corsOrigin}`);
});

// Send Pendo's buffered events before the process exits.
async function stop(): Promise<void> {
  await shutdown();
  process.exit(0);
}
process.on("SIGINT", () => {
  void stop();
});
process.on("SIGTERM", () => {
  void stop();
});
