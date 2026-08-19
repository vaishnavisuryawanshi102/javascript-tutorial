stud1 = 'Rahul'
stud2 = 'Onkar'
stud3 = 'Sourabh'



students = []

console.log(typeof(students))   //object


fruits = ['Apple','Banana','Orange','Grapes','Papaya']

console.log(fruits[0])   //'Apple'
console.log(fruits[1])   //'Banana'


console.log(fruits)
fruits.push("cherry")
console.log(fruits)


//fruits[9] = 'Mango'
//console.log(fruits)



fruits.unshift("Mango")    //0th index
console.log(fruits)



fruits.pop()  //last index element
console.log(fruits)



fruits.shift()   //remove 0th index number
console.log(fruits)





console.log("****************************")
//slice splice
subFruits = fruits.slice(2,4)  //returns new array
console.log(subFruits)



console.log(fruits)
fruits.splice(1, 0, "Kiwi","Guava")
console.log(fruits)

fruits.splice(4, 1)
console.log(fruits)

//push, pop, unshift, shift, splice, slice

//1 .

function reverseArray(arr){
    let reversed = [];
    for(let i = arr.length - 1; i>=0; i--){
        reversed.push(arr[i])
    }
    return reversed;
}
console.log(reverseArray([4, 5, 6, 7]));

//2 .

function SecondLargest(arr){
    let largest = -Infinity, second = -Infinity;
    for(let num of arr){
        if (num > largest){
            second = largest;
            largest = num;
        }else if (num > second && num < largest){
            second = num;
        }
    }
    return second;
}
console.log(SecondLargest([40, 50, 60, 70]))

//3 .

function mergeWithoutDuplicates(arr1, arr2){
    return[...new Set([...arr1, ...arr2])];
}
console.log(mergeWithoutDuplicates([9, 5, 6, 7],[8, 9, 4,10]))

//4 .

function frequencyCount(arr){
    let freq = {};
    for (let num of arr){
      freq[num] = (freq[num] || 0) + 1;  
    }
    return freq;

}
console.log(frequencyCount([9, 8, 8, 7, 7, 7]))

//5. 

function manulIncludes(arr, value){
    for (let item of arr){
        if(item === value) return true;
    }
    return false;
}
console.log(manulIncludes([2, 3, 4], 3))
console.log(manulIncludes([2, 3, 4,], 5))

//6. 

function shiftLeft(arr){
    if (arr.length === 0) return arr
    let first = arr.shift()
    arr.push(first)
    return arr;

    
}
console.log(shiftLeft([50, 60, 70 ,80]))

//7.

function rotateRight(arr, K){
    K %= arr.length
    return arr.slice(-K).concat(arr.slice(0, -K));
}
console.log(rotateRight([5, 6, 7, 8, 9, 10],7))

//8.

function removeDuplicate(arr){
    return[...new Set(arr)];
}
console.log(removeDuplicate([5, 6, 6, 7, 8, 7, 8, 9, 9, 9, 10]))



//9.


function multiplicationTable(){
    let table = []
    for (let i = 1; i <= 10; i++){
        let row = []
        for (let j = 1; j <=10; j++){
            row.push(i * j)
        }
        table.push(row)
    }
    return table
}
console.log(multiplicationTable())


//10.

function intersection(arr1, arr2){
    return arr1. filter(item => arr2. includes(item))
}
console.log(intersection([50, 60, 70, 80], [70, 80, 90, 100]))





















//for()











































































































//Write a program to find the second-largest number in an array

numArray = [84, 4, 8, 21, 41, 34]
let largestNum = 0
let smallestNum

let secondLargest   //

for(let i=0; i<numArray.length;i++){
    if(numArray[i] > largestNum){
        largestNum = numArray[i]
    }
}



//Ite    i     largestNum      numArray[i]        result / Condition

//1.     0.       0            numArray[0] =>84     84>0 largestNum = 84
//2.     1        84           numArray[1] =>4       4>84
//3.     2        84            numArray[2] =>8      8>8

//4      3        84            numArray[3] =>21     21>84
//5      4        84            numArray[4] =>41      41>84
//6.     5        84            numArray[5] =>34      34>84
//7.     6      

for(let i=0; i<numArray.length;i++){
    if(numArray[i] >smallestNum){
        smallestNum = numArray[i]
    }
}
console.log(smallestNum,"smallest number")

let fLargest = -Infinity
let sLargest = -Infinity
for( let i=0; i<numArray.length;i++){
    if(numArray[i] > fLargest){
        sLargest = fLargest
        fLargest = numArray[i]
    }else if (numArray[i] != fLargest && numArray[i] > sLargest){
        SLargest = numArray[i]
    }
}


console.log(sLargest, "Second Largest")

function findSecondLargest(array){


   if(numArray.length > 2){
    console.log("Array should contain greater than two elements")
 }
for(n of numArray){
    if(n>fLargest){
        sLargest = fLargest
        fLargest = n
    }else if (n !=fLargest && n >sLargest){
        sLargest = n
    }
}
console.log()
}

