import * as fs from "fs"

function readFromFile ()
{
    try{
        fs.readFile('employee.json','utf-8',(err,data)=> {
            if (err)
            {
                console.log(err)
            }
            else{
                    console.log(data)
            }
        })
    }
    catch(Error)
    {
        console.error(Error)
    }
}

readFromFile()

//File Write

function writeToFile()
{
    const data= JSON.stringify({
        "employees" : [
        {
            "id" : 3,
            "name" : "Sam",
            "position" : "Worker",
            "Department" : "Sales"
        } ,

        {
            "id" : 4,
            "name" : "Ram",
            "position" : "Lead",
            "Department" : "Oout of Office"
        }
    ]
} , null ,2)

fs.writeFile('employee.json',data ,'utf-8',(err)=>{
    if(err)
    {
        console.log(err)
    }
    else{
        console.log("File written successfully")
    }
})
}

writeToFile()
    