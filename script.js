const startButton = document.querySelector("#opening-button");
const openingH1 = document.querySelector("#opening-h1");
const homeButtons = document.querySelector(".home-buttons");
const navHome = document.querySelector(".nav-home");
const homeScreen = document.querySelector(".home-screen");
let openingScreenGone = false;

if(sessionStorage.getItem("introOpened") === "true") {
        startButton.style.display = "none"
         openingH1.style.display = "none",
         homeScreen.style.display = "block";
}

startButton.addEventListener("click", function() {
        startButton.style.display = "none"
         openingH1.style.display = "none",
         homeScreen.style.display = "block",
        openingScreenGone = true;
       sessionStorage.setItem("introOpened", "true");
    });

homeButtons.addEventListener("click", function(){
    if(openingScreenGone === true) {
        openingH1.style.display = "none", startButton.style.display = "none"
    }
});

navHome.addEventListener("click", function() {
    if(sessionStorage.getItem("introOpened") === "true") {
     startButton.style.display = "none",
      openingH1.style.display = "none",
       homeScreen.style.display = "block";
    }
});