"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var SalesEmployee_1 = require("./SalesEmployee");
var ProdEmployee_1 = require("./ProdEmployee");
var EmployeeDetails = /** @class */ (function () {
    function EmployeeDetails() {
        this.employees = [];
    }
    EmployeeDetails.prototype.addEmployee = function () {
        var salesen = new SalesEmployee_1.Sales(101, "Sam", "Sales");
        var proden = new ProdEmployee_1.Prod(102, "Samy", "Prod");
        this.employees.push(salesen, proden);
    };
    EmployeeDetails.prototype.printAllEmployees = function () {
        this.employees.forEach(function (emp) {
            console.log("Employeename.....", emp.empName);
            if (emp instanceof SalesEmployee_1.Sales) {
                emp.display();
                console.log(emp.calculateSalary(50000));
            }
            else if (emp instanceof ProdEmployee_1.Prod) {
                emp.display();
                console.log(emp.calculateSalary(60000));
            }
        });
    };
    return EmployeeDetails;
}());
var empDetails = new EmployeeDetails();
empDetails.addEmployee();
empDetails.printAllEmployees();
