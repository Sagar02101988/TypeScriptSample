"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sales = void 0;
var Employee_1 = require("../Employee");
//import {Employee} from "./sampleprojectTypeScript_20_April_2026"
var Sales = /** @class */ (function (_super) {
    __extends(Sales, _super);
    function Sales(empid, empName, Dept) {
        var _this = _super.call(this, empid, empName) || this;
        _this.baseSalary = 50000;
        _this.assinDept(Dept);
        return _this;
    }
    Sales.prototype.assinDept = function (Dept) {
        this.Dept = Dept;
        //console.log(`Sales {this.empName} in dept {this.Dept}`)
    };
    Sales.prototype.calculateSalary = function (incentive) {
        return this.baseSalary + incentive;
    };
    return Sales;
}(Employee_1.Employee));
exports.Sales = Sales;
