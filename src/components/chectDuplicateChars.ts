export function checkForDuplicates(input: string) {
  const arrayOfA = input.split("");
  const objectOfA: { [key: string]: number } = {};
  for (let i = 0; i < input.length; i++) {
    if (objectOfA[arrayOfA[i]]) {
      objectOfA[arrayOfA[i]]++;
    } else {
      objectOfA[arrayOfA[i]] = 1;
    }
  }
  return objectOfA;
}

export const duplicateOf = (input: string) => {
  const objectOfA: { [key: string]: number } = checkForDuplicates(input);
  console.log(objectOfA)
  let count = 0;
  Object.entries(objectOfA).forEach(([key, value]: [string, number]) => {
    if (value > 1) {
      console.log(`The entry ${key} is a duplicate and appears ${value} times`);
      count++;
    }
  });
  return count;
};
