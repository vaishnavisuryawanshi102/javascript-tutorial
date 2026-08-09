//  1. Convert given string to capitalize.
strPara = "Small efforts today lead to big achievements tomarrow"

function convertToUpperCase(str){
    return str.toUpperCase()
}
strUpperCase = convertToUpperCase(strPara)

console.log(strUpperCase)

// 2.Convert to lower case

strPara = "SMALL EFFORTS TODAY LEAD TO BIG ACHIEVEMENTS TOMARROW"

function convertToLowerCase(str){
    return str.toLowerCase()
}
strLowerCase = convertToLowerCase(strPara)

console.log(strLowerCase)

// 3.extract the the first word of a sentence

const extractFirstWord = (str) => {
    return str.charAt(0)
}
firstLetter = extractFirstWord(strPara)
console.log(firstLetter)

// 4. split a string into an array of words.


const ConvertArrayWord = str =>{
    return str .split(" ")
}
ArrayOfWords = ConvertArrayWord(strPara)
console.log(ArrayOfWords)

// 5. Replace all spaces in a string with hyphens (-).

function SpaceWithHyphen(str){
    arrayWords = str.split(" ")
    strWithHyphens = arrayWords.join("-")
    return strWithHyphens
}
strHyphens = SpaceWithHyphen(strPara)
console.log(strHyphens)

//do this using replaceAll("","-")

function SpaceWithCote(str){
    arrayWords = str.split(" ")
    strSpaceWithCote = arrayWords.join(" ")
    return strSpaceWithCote
}
strCote = SpaceWithCote(strPara)
console.log(strCote)

// 7. check if a string starts and ends with the same character.

function matchFirstAndLast(str){
    firstChar = str.charAt(0)
    lastChar = str.charAt(str.length - 1)
    if(firstChar == lastChar){
        return 'a string starts and ends with the same character'
    }else{
        return 'a string starts and ends with the different character'
    }
}
matchSTR = matchFirstAndLast(strPara)
console.log(matchSTR)

// 8. Reverse the characters in a string manually (without built- in functions).

function reverseString(str){
    reverseSTR = ''
    for(let i=str.length-1; i>0; i--){
        reverseSTR = reverseSTR + str[i]
    }
    return reverseSTR
}
reverseOutput = reverseString(strPara)
console.log(reverseOutput)

// 9.check if a string is a palindrome.

function isPalindrome(str){
    reverseSTR = ''
    for(let i=str.length-1; i>0; i--){
        reverseSTR = reverseSTR + str[i]
    }
    if(str === reverseSTR){
        console.log("is a palindrome")
    }else{
        console.log("is not a palindrome")
    }
}

isPalindrome(strPara)


// 10.Write a program to count the number of vowels in a given string.
  function countVowels(str){
    let count = 0;
    let vowels ="aeiouAEIOU";
    for (let i = 0; i < str.length; i++){
        if (vowels.includes(str[i])){
            count++;
        }
    }
    return count;
  }
  console.log(countVowels("SMALL EFFORTS TODAY LEAD TO BIG ACHIEVEMENTS TOMARROW"));



// 11.count the number of occurrence of a specific character in a string
 function countCharacter(str, char){
    let count = 0;
    for (let i = 0; i < str.length; i++ ){
        if (str[i] === char){
            count++;
        }
    }
    return count;
 }
 console.log(countCharacter("SMALL EFFORTS TODAY LEAD TO BIG ACHIEVEMENTS TOMARROW","O"));



