class Employee
{
    public readonly empid:number //to make it non editable since empid will be unique always use readonly
    public empName:String
    protected Dept:String

    constructor(empid:number,empName:String)
    {
        this.empid=empid
        this.empName=empName
    }

    assinDept(Dept:String)
    {
        this.Dept=Dept
    }

    display()
    {
        console.log( `EmpId : ${this.empid} , EmpName:${this.empName},Dept:${this.Dept}`)
    }
}

//const emp1=new Employee(101,"callback accepted")
//emp1.assinDept("IT")
//emp1.display()
//const emp2=new Employee(102,"San")
//emp2.assinDept("DevOps")
//emp2.display()

export{Employee}