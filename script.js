const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.innerText === "C") {
      display.value = "";
    } 
    else if (btn.innerText === "=") {
      display.value = eval(display.value);
    } 
    else {
      display.value += btn.innerText;
    }
  });
});