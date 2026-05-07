const container = document.getElementById("container");
const btn = document.getElementById("btn");

btn.addEventListener("click", event => {

let userselect = prompt("Enter the number of squares per side (1-100)", "16");

userselect = Number(userselect);
if (isNaN(userselect) || userselect < 1 || userselect > 100) {
    return
};

  container.innerHTML = "";
  container.style.gridTemplateColumns = `repeat(${userselect}, 1fr)`;
  container.style.gridTemplateRows = `repeat(${userselect}, 1fr)`;

let total = userselect * userselect;

for (let i = 0; i < total; i++) {

let divs = document.createElement('div');

divs.className = "child";

container.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = "black";
});
container.appendChild(divs);
}

});