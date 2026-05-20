let scores : number[] = [25,30,45,50,100,200,300]
//using for-each to iterate through the array
scores.forEach((score,index) => {
console.log('Element at index ${index}:${score}')
console.log('Element at index ${index}:${score}')
})

for(let i=0;i<scores.length;i=i+2)
{
    console.log('Element at index ${i}:${scores[i]$')
}

for(let score of scores)
{
    console.log(score)
}

//using some and every to check conditions
var hasHashighScore=scores.some(score => score >100)
console.log('Has any highscore above 100? ' + hasHashighScore)

let x: number = 10,y=15,z=12
let x1:String="10",y1="20"
if(x<y)
{
    console.log('x is smaller than y')
}
else{
    console.log('x is greater than y')
}

while(x<z)
{
    console.log('x is small than z')
    x++
}

do{
    console.log('z is small than y')
    z++
}while(z<y)

if(x1 != y1)
{
    console.log('both strings are different')
}
else if(x1 == y1)
{
    console.log('both are same')
}
else{
    console.log('undefined')
}
