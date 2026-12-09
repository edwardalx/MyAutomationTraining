export const A = ["a", "b", "c", "d", "e", "f", "a", "b", "a", "y"];
const unique: any[] = [];
let C = [];
let repeated: any;
const D: any = [];
console.log(repeated);

for (let i = 0; i < A.length; i++) {
  if (unique.includes(A[i])) {
    repeated = A[i];
    console.log(`${repeated} is repeated`);
    C.push(repeated);
  } else {
    unique.push(A[i]);
  }
}
console.log(C);

//how often is something repeated in an array (frequency)
console.log("C = ", C);
for (let i = 0; i < C.length; i++) {
  if (!D.includes(C[i])) {
    D.push(C[i]);
  }
}
console.log("D = ", D);
D.forEach((value: any, index: number) => {
  const final_repeated = A.filter((x: any) => x === D[index]);
  console.log(final_repeated);
  console.log(`${value} is repeated ${final_repeated.length} times`);
});

// const unique = A.filter((value, index, self) => {
//     return self.indexOf(value) === index;
// });
// console.log(unique);

const frequency: { [key: string]: number } = {};

for (let i = 0; i < A.length; i++) {
  if (frequency[A[i]]) {
    frequency[A[i]]++;
  } else {
    frequency[A[i]] = 1;
  }
}

console.log(frequency);

const entries = Object.entries(frequency);
entries.forEach(([key, value]: [string, number]) => {
  if (value > 1) {
    console.log(`${key} is repeated ${value} times`);
  }
});

export {};
