function display (msg:String)
{
    console.log("hello" + msg)
}

display("John")
display("Santner")

function add(a:number,b:number):number{
    return a+b
}

console.log("addition is " + (add(10,20)))

let mul=function(a:number,b:number)
{
    if(a>0 && b>0)
    return a*b
}

console.log(mul(10,20))

//ES6 notation arrow function
let div=(a:number,b:number) => {
    if(a>0 && b>0)
        return a/b
}

console.log(div(20,5))

//Optional Parameters question mark symbol is important

function addnum(a:number,b:number,c?:number)
{
    if(c==undefined) // important to tackle return statements
        return a+b
    return a+b+c
}

console.log(addnum(10,20))

//default Parameters

function multiply(a:number,b:number,c:number=1)
{
    return a*b
}

console.log(multiply(10,20))


//Rest Parameters 3 dots are important

function allAllStr(...strs : String[]) : string
{
    return strs.join("-")
}

console.log(allAllStr("er","la","nk","op","ii"))

//Create a function callin Callback function

function executeCallback(callback:(say:string)=>void)
{
    console.log("Execute callback")
    callback("callback called")
}

//callback function
function printt(said:string)
{
    console.log("callback accepted" + said)
}

executeCallback(printt)




