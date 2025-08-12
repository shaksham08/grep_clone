const isAlphaNumeric = (char) =>
  (char >= "0" && char <= "9") ||
  (char >= "a" && char <= "z") ||
  (char >= "A" && char <= "Z") ||
  char === "_";

const isDigit = (char) => char >= "0" && char <= "9";

const isCharacterClass = (pattern) =>
  pattern[0] === "[" && pattern[pattern.length - 1] === "]";

function matchPattern(inputLine, pattern) {
  if (pattern.length === 1) {
    return inputLine.includes(pattern);
    // check for digits
  } else if (pattern === "\\d") {
    return inputLine.split("").some((char) => isDigit(char));
    // check for alphanumeric
  } else if (pattern === "\\w") {
    return inputLine.split("").some((char) => isAlphaNumeric(char));
    // check for character class
  } else if (isCharacterClass(pattern)) {
    const chars = pattern.slice(1, pattern.length - 1);
    return inputLine.split("").some((char) => chars.includes(char));
  } else if (isCharacterClass(pattern)) {
    const chars = pattern.slice(1, pattern.length - 1);
    return inputLine.split("").some((char) => chars.includes(char));
  } else if (isCharacterClass(pattern) && pattern[1] === "^") {
    const chars = pattern.slice(2, pattern.length - 1);
    return !inputLine.split("").some((char) => chars.includes(char));
  } else {
    throw new Error(`Unhandled pattern ${pattern}`);
  }
}

function main() {
  const pattern = process.argv[3];
  const inputLine = require("fs").readFileSync(0, "utf-8").trim();

  if (process.argv[2] !== "-E") {
    console.log("Expected first argument to be '-E'");
    process.exit(1);
  }

  // You can use print statements as follows for debugging, they'll be visible when running tests.
  console.error("Logs from your program will appear here");

  // Uncomment this block to pass the first stage
  if (matchPattern(inputLine, pattern)) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

main();
