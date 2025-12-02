const fs = require('fs');
const path = require('path');

// Read the input file
const inputPath = path.join(__dirname, '../inputs/day01.txt');
const input = fs.readFileSync(inputPath, 'utf-8');

// Split by newlines and filter out empty lines
const lines = input.split('\n').filter((line: string) => line.trim() !== '');

// Parse each line: extract direction (L or R) and number
const instructions = lines.map((line: string) => {
  const direction = line[0]!; // First character (L or R) - non-null assertion since we filtered empty lines
  const number = parseInt(line.slice(1), 10); // Rest of the string as number

  return {
    direction,
    number
  };
});

let position: number = 50;
let zeroes: number = 0;

instructions.forEach((inst: { direction: string; number: number }) => {
  // console.log(`Direction: ${inst.direction}, Number: ${inst.number}`);
  
  if (inst.direction == "R") {
    position += inst.number;
    while (position > 100) {
      position -= 100;
      zeroes += 1;
    }
  } else {
    if (position == 0) position = 100;
    position -= inst.number;
    while (position < 0) {
      position += 100;
      zeroes += 1;
    }
  }

  position = position % 100;
  if (position == 0) zeroes += 1;
  // console.log(`Zeroes: ${zeroes}, Position: ${position}\n`);
});

console.log(`Final position: ${position}`);
console.log(`Zeroes: ${zeroes}`);
