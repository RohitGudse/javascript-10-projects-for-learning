let expression = "";

function append(value) {
  expression += value;
  document.getElementById("display").value = expression;
}

function calculate() {
  try {
    expression = eval(expression).toString();
    document.getElementById("display").value = expression;
  } catch {
    alert("Invalid Expression");
  }
}
