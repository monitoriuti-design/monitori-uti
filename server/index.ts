import { spawn } from "child_process";
import path from "path";

const port = process.env.PORT || "5000";

console.log(`Starting MONITORI UTI - Next.js 14 on port ${port}...`);

const nextDev = spawn("npx", ["next", "dev", "-p", port], {
  cwd: process.cwd(),
  stdio: "inherit",
  shell: true,
});

nextDev.on("error", (error) => {
  console.error("Failed to start Next.js:", error);
  process.exit(1);
});

nextDev.on("exit", (code) => {
  console.log(`Next.js process exited with code ${code}`);
  process.exit(code ?? 0);
});

process.on("SIGINT", () => {
  nextDev.kill("SIGINT");
});

process.on("SIGTERM", () => {
  nextDev.kill("SIGTERM");
});
