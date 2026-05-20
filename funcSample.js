function display(msg) {
    console.log("hello" + msg);
}
display("John");
display("Santner");
function add(a, b) {
    return a + b;
}
console.log("addition is " + (add(10, 20)));
var mul = function (a, b) {
    if (a > 0 && b > 0)
        return a * b;
};
console.log(mul(10, 20));
//ES6 notation arrow function
var div = function (a, b) {
    if (a > 0 && b > 0)
        return a / b;
};
console.log(div(20, 5));
//Optional Parameters question mark symbol is important
function addnum(a, b, c) {
    if (c == undefined) // important to tackle return statements
        return a + b;
    return a + b + c;
}
console.log(addnum(10, 20));
//default Parameters
function multiply(a, b, c) {
    if (c === void 0) { c = 1; }
    return a * b;
}
console.log(multiply(10, 20));
//Rest Parameters 3 dots are important
function allAllStr() {
    var strs = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        strs[_i] = arguments[_i];
    }
    return strs.join("-");
}
console.log(allAllStr("er", "la", "nk", "op", "ii"));
//Create a function callin Callback function
function executeCallback(callback) {
    console.log("Execute callback");
    callback("callback called");
}
//callback function
function printt(said) {
    console.log("callback accepted" + said);
}
executeCallback(printt);
