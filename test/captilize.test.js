import { capitalize } from "../index.js"

test("capitalize 'caleb", () => {
    expect(capitalize("caleb")).toBe("Caleb");
})