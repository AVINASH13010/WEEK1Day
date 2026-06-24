let name="JavaScript"; //Given String for Reversal
let reversedName = ""; //Empty String to store the reversed string

for (let i = 0; i < name.length; i++) {  //Looping through the given string
    let ch = name.charAt(i);  //Getting the String into character at index i
    reversedName = ch + reversedName; //Concatenating the character to the reversed string
}

console.log(reversedName); //Printing the reversed string