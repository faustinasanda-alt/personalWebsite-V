const startButton = document.querySelector("#opening-button");
const openingH1 = document.querySelector("#opening-h1");
const homeScreen = document.querySelector(".home-screen");
const homeButtons = document.querySelector(".home-buttons");
let openingScreenGone = false;


startButton.addEventListener("click", function() {startButton.style.display = "none",
    openingH1.style.display = "none", homeScreen.style.display = "block", 
    openingScreenGone = true
    });

    if(openingScreenGone)

