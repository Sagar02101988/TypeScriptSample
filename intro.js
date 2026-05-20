var msg = "Hello World";
console.log(msg);
//let,var,const are used to declare variables
var age = 45;
var message = "HelloWorld";
var sign = false;
console.log(age);
// for compiling use tsc along with filename.tsc
// after compiling file gets converted to Js then use command node filename.js to execute . Note only js file will be executed
var employee = {
    empId: 102,
    empName: "Sagar"
};
console.log(employee.empId + employee.empName);
//to declare annotation use : in object and while assigning value use = in object
var employee1;
employee1 = {
    empId: 100,
    empName: "Rachel"
};
console.log(employee1.empId);
var employee3;
employee3 =
    {
        empId: "C1033",
        name: "veer"
    };
console.log(employee3.empId, employee3.name);
