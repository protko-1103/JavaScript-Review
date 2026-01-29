
//JavaScript Review!

const nums = []; //make the array exist

for(let i=0;i<20;i++){

nums.push(Math.floor(Math.random() * 101)); //fill with 20 random numbers 1-100

}

console.log("Initial array: ", nums);


function findMaximum(nums){ //finding the maximum value (biggest number in the array)

let currentMax = nums[0]; //assign the maximum to some arbitrary value. this changes later depending on the if condition.

for(let i=0;i<20;i++){

if(currentMax < nums[i]){ //is that arbitrary maximum actually the maximum value? let's see.

currentMax = nums[i]; //if it is, we reassign it

}

}

return currentMax;

}

console.log("Max value: ", findMaximum(nums));


function findMinPosition(nums){ //finding the POSITION of the minimum value

let currentMin = nums[0]; //like before, let's set the current minimum value to an arbitrary number

for(i=0;i<20;i++){ //then we check through the array to see if that arbitrary value is bigger than the one next to it.

if(currentMin > nums[i]){ 

currentMin = nums[i]; //same idea as before

}


}

let minIndex = nums.indexOf(currentMin); //finds the position based on what the first instance of the minimum value is.

return minIndex;

}

console.log("Minimum position: ", findMinPosition(nums));



nums.sort(function(a,b){return b-a}); //sort in descending order (that is why b-a not a-b)

console.log("Descending array: ", nums);


const students = { //sets up a group of students with final grades, forgive the league of legends references lmao

Graves: 37,
Gwen: 91,
Nilah: 100,
Yuumi: 5,
Caitlyn: 90,
Katarina: 70,
Darius: 67

};


function calcAverage(){

let averageGrades = 0;

for (const [key, value] of Object.entries(students)) { //iterates through all the pairs and adds up the value which is their grades

averageGrades += value;

}

averageGrades /= 7; //divides by the amount of students

averageGrades= Math.round(averageGrades);

return averageGrades;

}

console.log("Class Average: ", calcAverage());


