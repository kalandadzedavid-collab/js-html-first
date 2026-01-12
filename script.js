const burger = document.querySelector(".burger");

console.log(burger);

const nav = document.querySelector(".navigation");
console.log(nav);

const closem = document.querySelector(".close")
console.log(closem);

burger.addEventListener("click", () => {
    nav.style.display = "flex";
    burger.style.display = "none";
    closem.style.display = "block"

    console.log(burger);
    console.log(nav);
    console.log(closem);
});

closem.addEventListener("click", () => {
    nav.style.display = "none";
    burger.style.display = "block"
    closem.style.display = "none"

    console.log(burger);
    console.log(nav);
    console.log(closem);
});

const redButton = document.querySelector(".red-button")
console.log (redButton)

const redBox = document.querySelector(".red")
console.log(redBox)

const greenClose = document.querySelector(".green-close")
console.log(greenClose)

redButton.addEventListener("click", () => {
    redBox.style.display = "block"
})

greenClose.addEventListener("click", () => {
    redBox.style.display = "none"
})