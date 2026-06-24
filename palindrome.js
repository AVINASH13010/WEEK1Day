let str = "ADA"; //Given String for Palindrome Check
let reversedStr = "";   //Empty String to store the reversed string
let originalStr = str; //Storing the original string for comparison

for (let i = 0; i < str.length; i++) { //Looping through the given string
    let ch = str.charAt(i); //Getting the String into character at index i
    reversedStr = ch + reversedStr; //Concatenating the character to the reversed string
}

if (originalStr === reversedStr) { //Comparing the original string with the reversed string
    console.log(originalStr + " :  is a Palindrome");  //Printing the result if the string is a palindrome
}
else {
    console.log(originalStr + " :  is not a Palindrome"); //Printing the result if the string is not a palindrome
}