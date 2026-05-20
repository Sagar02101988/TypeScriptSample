function tackleError(text:String)
{
    console.error("Error" + text)
}

function SqrtVal(val:number)
{
    if(val<0)
    {
     tackleError("Cannot calculate square root since value is below zero")
        }
}

SqrtVal(-1)

function squarerootVal(value:number)
{
    try{
        if(value <0)
        {
            throw new Error("Cannot calculate");
            
        }
        else{
            console.log(Math.sqrt(value))
        }
    }
    catch(error:any)
    {
        console.error("Error" + error.message)
    }
}

squarerootVal(2)