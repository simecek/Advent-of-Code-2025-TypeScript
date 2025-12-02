// A simple function with explicit types
function add(a: number, b: number): number {
  return a + b;
}

const result = add(2, 3);
console.log("2 + 3 =", result);

// Uncomment this line to see TypeScript catch an error:
// const wrong = add("2", 3); // ❌ "2" is not a number

