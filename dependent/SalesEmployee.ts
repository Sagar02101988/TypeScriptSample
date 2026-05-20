import {Employee} from "../Employee"
//import {Employee} from "./sampleprojectTypeScript_20_April_2026"
class Sales extends Employee
{
    private baseSalary:number=50000
    constructor(empid:number,empName:String,Dept:String)
    {
        super(empid,empName)
        this.assinDept(Dept)
    }

    assinDept(Dept:String):void{
        this.Dept=Dept
        //console.log(`Sales {this.empName} in dept {this.Dept}`)
    }

    calculateSalary(incentive:number):number{
        return this.baseSalary+incentive
    }
}

export{Sales}