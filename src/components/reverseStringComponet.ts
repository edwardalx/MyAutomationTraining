export const reverseString = (input: string) => {
  const inputToArray = input.split("");
  const result = inputToArray.reverse();
  const final = result.toString();
  return final;
};
