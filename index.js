// function to capitalize the first letter of a word
export function capitalize(string){
    return string
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

// calculator function
export function calculator(num1, operator, num2){
    switch(operator){
        case "add":
            return num1 + num2;
             
        case "subtract":
            return num1 - num2;
            
        case "divide":
            return num1 / num2;
            
        default:
            throw new Error("Invalid operator or inputs");
                    
    }
}

// check if word is palindrome
export function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}   
