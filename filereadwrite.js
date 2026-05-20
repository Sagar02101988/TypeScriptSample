"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
function readFromFile() {
    try {
        fs.readFile('employee.json', 'utf-8', function (err, data) {
            if (err) {
                console.log(err);
            }
            else {
                console.log(data);
            }
        });
    }
    catch (Error) {
        console.error(Error);
    }
}
readFromFile();
//File Write
function writeToFile() {
    var data = JSON.stringify({
        "employees": [
            {
                "id": 3,
                "name": "Sam",
                "position": "Worker",
                "Department": "Sales"
            },
            {
                "id": 4,
                "name": "Ram",
                "position": "Lead",
                "Department": "Oout of Office"
            }
        ]
    }, null, 2);
    fs.writeFile('employee.json', data, 'utf-8', function (err) {
        if (err) {
            console.log(err);
        }
        else {
            console.log("File written successfully");
        }
    });
}
writeToFile();
