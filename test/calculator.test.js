import { calculator } from "../index.js";
test('3 + 2 to equal 5', () => { 
    expect(calculator(3, "add", 2)).toBe(5);
 });

 test('7 - 2 to equal 5', () => {
    expect(calculator(7, "subtract", 2)).toBe(5);
  });