function GetHistory() {
    return document.getElementById('history-value').innerText;
}
function PrintHistory(num) {
    document.getElementById('history-value').innerText = num;
}
function GetOutput() {
    return document.getElementById('output-value').innerText;
}
function printOutput(num) {
    if (num == "") {
        document.getElementById('output-value').innerText = num;
    }   
    else {
        document.getElementById('output-value').innerText = getFormattedNumber(num);
    }
    
}
function getFormattedNumber(num) {
    if (num == "-") {
        return "";
    } 
    var n = Number(num);
    var value = n.toLocaleString("en");
    return= value;
} 
function reaverseNumberFormat(num) {
    return Number(num.replace(/,/g, ''));
}
var oprator = document.getElementsByClassName("oprator");
var i = 0; i < oprator.length; i++) {
    oprator[i].addEventListener('click', function () {
        if (this.id == "clear") {
            PrintHistory("");
            printOutput("");
        }
        else if (this.id == "backspace") {
            var output = GetOutput().toString();
            if (output) {
                output = output.substr(0, output.length - 1);
                printOutput(output);
            }
        }
        else {
            var output = GetOutput();
            var history = GetHistory();
            if (output == "" && history != "") {
                if (isNaN(history[history.length - 1])) {
                    history = history.substr(0, history.length - 1);
                }
            }
            if (output != "" || history != "") {
                output = output == "" ? output : reaverseNumberFormat(output);
                history = history + output;
                if (this.id == "=") {
                    var result = eval(history);
                    printOutput(result);
                    PrintHistory("");
                }
                else {
                    history = this.id;
                    PrintHistory(history);
                    printOutput("");

                };
            }
        }
    }
}
var number = document.getElementsByClassName("number");

for (var i = 0; i < number.length; i++) {

    number[i].addEventListener('click', function () {

        var output = reverseNumberFormat(getOutput());

        if (output != NaN) { //if output is a number

            output = output + this.id;

            printOutput(output);

        }

    });

}