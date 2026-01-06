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

// function elapsedTime(startTime , endTime ){
//  const start = new Date(startTime).getTime();
//  const end = new Date (endTime).getTime();

//  const diffrence = (end-start);
//  const minutes = diffrence /(1000 * 60);
//  return Math.floor(minutes);
// }


// const t1 = "2025-09-08T10:00:00";
// const t2 = "2025-09-08T10:45:00";

// console.log(elapsedTime(t1,t2));


// 3. Age Calculator from Full Birthdate Create a function that accepts a full birthdate (YYYY-MM-DD)
//  and calculates the age in years, months, and days.

// const userDob = prompt("Enter your date of birth (yyyy-MM-DD)");
// calculateAge(userDob)
// function calculateAge(userAge){
//  let birth = new Date(userAge).getTime();
//  let currentDate = new Date().getTime();

//  let totalAge = currentDate - birth ; 
//  let ageInYear = totalAge / 1000 / 60 / 60 / 24 / 365;
//  console.log(Math.round(ageInYear));
 
// }

// 4. Get First Day of Current Month 
// Return the date of the first day of the current month.


// function getFunCurentMonth(){
//  const today = new Date();
//  return new Date(today.getFullYear(),today.getMonth() , 2)
// }
// const firstDay = getFunCurentMonth();
// console.log(firstDay);

// 5. Get Last Day of Current Month
// Write a function that returns the last date (e.g., 31, 30, or 28/29) of the current month.


// function getFucCurentDate(){
//  const today = new Date();
//  return new Date(today.getFullYear() , today.getMonth()+ 1 ,0).getDate();
// }
// const lastDay = getFucCurentDate();
// console.log(lastDay);



// 6. Human-Friendly "Time Ago"
// Create a function that returns strings like:
// ○ "Just now"
// ○ "5 minutes ago"
// ○ "2 hours ago"
// ○ "1 day ago" based on a past timestamp.


// function timeAgo(pastTime){
//  const past = new Date(pastTime);
//  const now = new Date();

//  if(isNaN(past))return "Invalid Date";

//  const seconds = Math.floor((now - past) / 1000);
//  if(seconds < 10 ){
//   return "Just Now";
//  }
//  if((seconds < 60)){
//   return `${seconds}  Second Ago`;
//  }
//  const minutes = Math.floor(seconds/60);
//  if(minutes < 60){
//   let minText ;
//   if (minutes > 1){
//    minText = `${minutes} minutes ago`;
//   }
//   else{
//    minText = `${minutes} minute ago`;
//   }
//   return minText;
//  }
//  const hours = Math.floor(minutes /60);
//  if(hours < 24 ){  
//   let hourText;
//   if(hours > 1){
//    hourText = `${hours} hours ago`; 
//   }
//   else{
//    hourText = `${hours} hour ago`;
//   }
//   return hourText;
//  }

//  const days = Math.floor(hours / 24);

//   let text;
//   if (days > 1){
//    text = days + "days ago";
//   }else {
//    text = days + "day ago";
//   }
//   return text;
// }


// console.log(timeAgo(new Date(Date.now() - 3000))); //Just Now
// console.log(timeAgo(new Date(Date.now() - 5 * 60000))); //5 Minutes
// console.log(timeAgo(new Date(Date.now() - 2 * 3600000))); // 2 hours ago
// console.log(timeAgo(new Date(Date.now() - 86400000)));//1 day


// 7. Countdown Timer Create a simple countdown function to a future date (e.g., New Year), 
// showing days,hours, minutes, seconds remaining.

// function countdownTo(TargetDate){
//  const now = new Date();
//  const target = new Date(TargetDate);

//  if(isNaN(target)){
//     return "Invalid Date";
//  }

//  const diff = target -now ;

//  if(diff <= 0){
//   return "Time's Up!";
//  }
//  const days = Math.floor(diff /(1000 * 60 * 60 * 24 ));
//  const hours = Math.floor((diff/ (1000 * 60 * 60 )) % 24);
//  const minutes = Math.floor((diff / (1000 * 60) ) % 60);
//  const seconds = Math.floor((diff / (1000 ) % 60));

//  return `${days} Days ${hour} Hours  ${minutes} Minutes ${seconds} Seconds` 

// }


// console.log(countdownTo("2026-01-01T00::00"));


// 8. Time Difference in Hours and Minutes
// Given two dates, return the difference in hours and minutes, like: "3 hours 25
// minutes".

// function timeDiff (startDate , endDate){
//  const start = new Date(startDate);
//  const end = new Date(endDate);

//  // validation 
//  if(isNaN(start) || isNaN(end)){
//   return "Invalid Date";
//  }

// let diffM = end - start;

// if (diffM < 0 ){          // "abs" Handle negitive values
//  diffM = Math.abs(diffM);
// }

// const totalMins = Math.floor(diffM / (1000 * 60));
// const hours = Math.floor(totalMins / 60);
// const mins = totalMins % 60 ;

// let hourText = "";
// let minsText = "";

// if(hours !== 1){
//   hourText = hours +"hours";
// }else {
//  hourText = hours +"hour";
// }

// if(mins !== 1){
//  minsText = mins + "Minutes";
// }else{
//  minsText =  mins + "Minute";
// }
// return mins + "Minutes" + " " + hours + "Hours";
// }


// console.log(
//   timeDiff(
//     "2025-08-09T10:15:00",
//     "2025-08-09T13:40:00"
//   )
// );


// 9. Check if Date is Weekend or Weekday
// Write a function that returns "Weekend" or "Weekday" based on a given date string.

// function checkDayType(datestr){
//  const date = new Date(datestr);

//  // validation
//  if(isNaN(date)){
//   return "Invalid Date";
//  }

//  const day = date.getDay(); //0 = sunday , 6 saturday 
//  if(day === 0 || day === 6){
//   return "weekend";
//  } 
//  else {
//   return "weekday";
//  }
// }

// console.log(checkDayType("2026-01-04")); // sunday
// console.log(checkDayType("2026-01-05")); // Monday

// 10. Compare Birthdays
// Ask for two people’s birthdates and return who is older and by how many years/days.

// function compareDob(date1, date2){
//  const d1 = new Date(date1);
//  const d2 = new Date(date2);

//  // validation
//  if(isNaN(d1) || isNaN(d2)){
//   return "Invalid Date";
//  }

//  let older , younger;

//  if(d1 < d2){
//   older = d1;
//   younger = d2;
//  }
//  else if (d2 < d1){
//   older = d2;
//   younger = d1;
//  }
//  else{
//   return "Both People are Same Age";
//  }

//  // total diffrence in miliseconds
//  const diff = younger - older;

//  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
//  const years = Math.floor(totalDays / 365);
//  const days = totalDays % 365;

//  return  `The older persom is older by${years} and ${days}`;

// }

// console.log( compareDob("2005-05-19 ", " 2005-05-19"));
// console.log(compareDob("2005-05-19" , "2004-03-10"));


// 12. Date Validator
// Write a function that checks whether a given date string is a valid date (e.g., using
// Date.parse() or new Date()).
