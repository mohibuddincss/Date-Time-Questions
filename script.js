// 1. Custom Date Formatter
// Write a function that takes a Date object and returns a formatted string like:
// "Saturday, 9 August 2025".


// function formatDate(date){
//   const days = ["Monday" ,"Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Saturday" , "Sunday" ];
//  const months = ["January", "Febrary" , "March" , "April" , "May" , "June" , "July" , "August"  , "Spetember" , "October" , "November" , "December"];

//  const dayName = days[date.getDay()];
//  const dayNumber = date.getDate();
//  const monthName = months[date.getMonth()];
//  const year = date.getFullYear();

//  return `${dayName} , ${dayNumber} ${monthName} ${year}`;
// }

// const today = new Date("2025-09-08");
// console.log(formatDate(today));



// 2. Elapsed Time in Minutes Given two timestamps, calculate how many minutes have passed between them.

function elapsedTime(startTime , endTime ){
 const start = new Date(startTime).getTime();
 const end = new Date (endTime).getTime();

 const diffrence = (end-start);
 const minutes = diffrence /(1000 * 60);
 return Math.floor(minutes);
}


const t1 = "2025-09-08T10:00:00";
const t2 = "2025-09-08T10:45:00";

console.log(elapsedTime(t1,t2));
