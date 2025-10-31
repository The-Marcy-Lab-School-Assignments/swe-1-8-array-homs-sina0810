// find
const getUserById = (arr, id) => { 
 return arr.find((user) => user.id === id)
};

// findIndex
const getIndexOfApple = (arr, foods) => {
    return arr.findIndex((food) => food.name === "apple" )
 };

// reduce
const getSquaredTotal = (arr) => {
  const squared = arr.reduce((accumulator , curentValue) =>{
    return accumulator  + curentValue * curentValue
  }, 0) 
  {
    return squared
  }
 };
 

// every
const hasOnlyEvenNumbers = (arrNums) => { 
  if (arrNums % 2 !== 0) return false
  const evenNums = arrNums.every(num => num % 2 === 0)
  return evenNums
}
// Is there something worng with the question 
// because it doesn't run no matter what!!!



// some
const anyGreaterThan10 = (arr) => { 
   return arr.some((num) => num > 10)
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => {
  return arr.map((num) => Math.round(num))
 };

const onlyStrings = (arr) => {
  return arr.filter((word) => typeof word === "string")
 };// we use typeof to check the arr value 

const stringsToLength = (arr) => {
  return arr.map(word => word.length)
};

const totalGreaterThanGiven = (arr, nums) => {
    const greaterThan = arr.reduce((accumulator , curentValue) =>{
      return accumulator + curentValue 
    }, 0)
    const sum = greaterThan > nums 
    {
      return sum
    }
 };

const numberOfLongWords = (arr) => { 
  if(arr.length < 4 === 0)
    return 0
  const LongWords = arr.filter((word) => word.length > 4)
    return LongWords.length
};

const numberOfCharacters = (arr) => {
  let charSplit = arr.split('')
   const charactors =  charSplit.reduce((accumulator, currValue) =>{
    return 
   })
}

const removeJerkFromCompany = (arr, company) => {
   arr.findIndex((word) => arr.personality === "jerk" )
  .splice()
};

const chosenCoordinates = () => { };

// Sorting Functions
const sortWords = (arr) => { 
   return [...arr].sort((a,b) => a.localeCompare(b))
};

const sortNumbers = (arr) => {
  return arr.sort((a,b) => a-b)
 };

const sortNumbersBetter = (arr) => { 
  const numberBetter = arr.sort((a,b) => {
    if(b > a){
      return b-a
    } if (a > b){
      return a-b
    }
  })
  return numberBetter
};

const sortUsersByOrder = () => { };

const sortUsersByName = () => { };

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
