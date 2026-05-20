"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
var Employee = /** @class */ (function () {
    function Employee(empid, empName) {
        this.empid = empid;
        this.empName = empName;
    }
    Employee.prototype.assinDept = function (Dept) {
        this.Dept = Dept;
    };
    Employee.prototype.display = function () {
        console.log("EmpId : ".concat(this.empid, " , EmpName:").concat(this.empName, ",Dept:").concat(this.Dept));
    };
    return Employee;
}());
exports.Employee = Employee;
