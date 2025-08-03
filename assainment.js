/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
 var each =area /2;
 console.log(each);



 /** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if (money >= 25000){
    console.log("Laptop")
}
else if (money >= 10000){
    console.log("Cycle")
}
else {
    console.log("Chocolate")
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

for( var x = 1; x <= lastDay ; x++)

    if (x % 3 === 0){
        console.log( x + "-medicine");
    }
    else { console.log ( x + "-rest")}


    /** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

if(fileName.startsWith ("#")){
    console.log("Store")
}
else if (fileName.endsWith (".pdf")){
    console.log("Store")
} 
else if (fileName.endsWith(".docx")){
    console.log( "Store")
}
else{console.log( "Delete")

}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here

var Email= student.name +student.roll + "." + student.department + "@ph.ac.bd";

console.log(Email)




/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
  
var currentSalary = startingSalary ;

for (var i =1; i <=experience; i++){
    currentSalary= currentSalary+currentSalary*0.05; //365/5%=0.05
}
console.log(currentSalary.toFixed(2));