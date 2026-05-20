let msg= "Hello World";
console.log(msg);
//let,var,const are used to declare variables
let age:number =45;
let message:String = "HelloWorld";
let sign:boolean= false;
console.log(age);
// for compiling use tsc along with filename.tsc
// after compiling file gets converted to Js then use command node filename.js to execute . Note only js file will be executed

let employee = {
    empId: 102,
    empName : "Sagar"
}

console.log(employee.empId + employee.empName)

//to declare annotation use : in object and while assigning value use = in object
let employee1: {
    empId:number , empName:String
}

employee1 = {
    empId:100,
    empName:"Rachel"
}

console.log(employee1.empId);

//pre ES6 notation
let employeeDesc:String = employee1.empId + " with " + employee1.empName + " works in IT";
console.log(employeeDesc)
//post ES6 notation
//let employeeDesc1:String = (`${employee1.empId}  , ${employee1.empName}')
//console.log(employeeDesc1)
let employee3 : {
    empId:number | String,
    name: String
}

employee3 = 
{
    empId:"C1033",
    name:"veer"
}

console.log(employee3.empId,employee3.name)

function greet(msg:any):void(
    console.log(msg)
)

greet(23)

