// Exercise 1 – Sum of Numbers

const numbers = [5, 10, 15, 20];

function sumArray (numb){
     let x = 0
    for( const num of numb){
       
        x = num + x; 
        
    }
    console.log(x);
}
sumArray(numbers)

// End of Exercise 1 – Sum of Numbers

// Exercise 2 – Filter Names by Length


const names = ["ALi", "sara", "omar", "lina", "mohamed"];
function longNames(names){
  let result = names.filter(nam => nam.length > 3)
  console.log(result)
}

console.log(longNames(names))

