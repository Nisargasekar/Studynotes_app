function add(val) {
    document.getElementById("res").value += val;
}

function clearScreen() {
    document.getElementById("res").value = "";
}

function deleteLast() {
    let exp = document.getElementById("res").value;
    document.getElementById("res").value = exp.slice(0, -1);
}

function calculateResult() {
    let exp = document.getElementById("res").value;

    try {
        let result = eval(exp);
        document.getElementById("res").value = result;
    } catch {
        document.getElementById("res").value = "Error";
        setTimeout(clearScreen, 1500);
    }
}