const A = "missisippi";
let arrayOfA = A.split("");
let objectOfA: { [key: string]: number } = {};


// Count the frequency of each character in the string

for (let i = 0; i < arrayOfA.length; i++) {
  if (objectOfA[arrayOfA[i]]) {
    objectOfA[arrayOfA[i]] = objectOfA[arrayOfA[i]] + 1;
  } else {
    objectOfA[arrayOfA[i]] = 1;
  }
}

console.log(objectOfA);

// Finding the mode of the string
let entries: [string, number][] = Object.entries(objectOfA);
// const max = Math.max(...entries.map(([_, v]) => v));
const max = Math.max(...entries.map(([_, v]) => v));
for (let i = 0; i < entries.length; i++) {
  if (entries[i][1] === max) {
    console.log(`${entries[i][0]} is repeated ${entries[i][1]} times`);
  }
}
entries.forEach(([key, value]: [string, number]) => {
  if (value === max) {
    console.log(`${key} is the most repeated character in the string`);
  }
});

export {};
