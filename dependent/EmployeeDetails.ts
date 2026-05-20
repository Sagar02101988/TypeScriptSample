import {Employee} from "../Employee"
import {Sales} from "./SalesEmployee"
import{Prod} from "./ProdEmployee"

class EmployeeDetails
{
    private employees : Employee []=[]
    addEmployee() : void{
        let salesen=new Sales(101,"Sam","Sales")
        let proden=new Prod(102,"Samy","Prod")
        this.employees.push(salesen,proden)
    }
    printAllEmployees():void{
        this.employees.forEach(emp=>{
            console.log("Employeename.....", emp.empName)
            if(emp instanceof Sales)
            {
                emp.display()
                console.log(emp.calculateSalary(50000))
            }
            else if(emp instanceof Prod)
            {
                emp.display()
                console.log(emp.calculateSalary(60000))
            }
                

        })
    }

}

let empDetails =new EmployeeDetails()
empDetails.addEmployee()
empDetails.printAllEmployees()