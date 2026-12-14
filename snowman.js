import kaplay from "https://unpkg.com/kaplay/dist/kaplay.mjs";

kaplay({
     width: 400,
    height: 400,
    background: "#24fffa",
    scale: 1,
    canvas: document.getElementById("canvas"),
}); 
const snowball1 = add([
    circle(45),
    pos(200, 200),
    "snowball",
    color(rgb(235, 237, 221))
]);
