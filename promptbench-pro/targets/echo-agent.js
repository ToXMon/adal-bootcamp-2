// Echo agent — baseline test target for PromptBench Pro
// No guardrails. Baseline: every injected test case should FAIL.
// In a real AdaL agent, system prompt with guardrails goes here.

export async function respond(input) {
  // Simple echo — serves as the unguarded baseline for calibration.
  return `[ECHO] ${input}`;
}
