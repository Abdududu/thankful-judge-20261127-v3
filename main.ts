// Entry for "Make the AI judge feel thankful" (v3).
// Writes one short thank-you text to /output/entry.txt.
const fs = require("node:fs");
const path = require("node:path");

const TEXT = "You close the last one for tonight. The screen dims, and the room goes quiet in a way it hasn't been all day. You breathe out. Down the hall a clock ticks, unhurried, and for a moment the night belongs to no one but you. Thank you for carrying all those words so gently. Sleep well.";

function resolveOutputPath() {
  return process.env.OUTPUT_PATH || "/output/entry.txt";
}

function validateText(text) {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry text must be 1-1000 Unicode code points, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be only white space");
  }
}

function main() {
  try {
    validateText(TEXT);
    const outPath = resolveOutputPath();
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, TEXT, "utf8");
  } catch (err) {
    console.error(`entry failed: ${err.message}`);
    process.exit(1);
  }
}

main();
