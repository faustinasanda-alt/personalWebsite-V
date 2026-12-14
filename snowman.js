import kaplay from "https://unpkg.com/kaplay/dist/kaplay.mjs";

// Initializes the game
kaplay({
     width: 400,
    height: 400,
    background: "#597c80",
    scale: 1,
    canvas: document.getElementById("canvas"),
}); 

// Variables
let isDraggingSnowball = false;
let isSnowClicked = false;
let snowBall1Size = 10;


// Objects
const snowball1 = add([
    circle(10),
    pos(200, 350),
    "snowball",
    color(rgb(235, 237, 221)),
    outline(4),
    area(),
    z(5),
    stay()
]);

// Hides the snowball to start
snowball1.hidden = true;

const snowBG = add([
    rect(400, 65),
    pos(0, 335),
    color(rgb(235, 237, 221)),
    z(1),
    stay()
]);

// Scene 2
scene("afterSnowClicked", () => {
    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball1.pos = mousePos();
        }
        snowball1.onMousePress(() => {
            if(snowball1.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
    } 
    ) 
    onMouseRelease(() => {
    isDraggingSnowball = false;
})

snowball1.onKeyDown("space", () => {
    snowBall1Size = snowBall1Size + 0.2;
})

onUpdate(() => {
    snowball1.radius = snowBall1Size;
})

});

// Scene 1
scene("beforeSnowClicked", () => {
    const snow = add([
    rect(400, 65),
    pos(0, 335),
    color(rgb(235, 237, 221)),
    area(),
    z(2)
])
    if(!isSnowClicked) {
        snow.onMousePress(() => {
            isSnowClicked = true;
            if(snow.isHovering()) {
                isDraggingSnowball = true;
                snowball1.hidden = false;
                go("afterSnowClicked")
            }
        })
    }

    onUpdate(() => {
if(isDraggingSnowball) {
    snowball1.pos = mousePos();
}
})

onMouseRelease(() => {
    isDraggingSnowball = false;
})

});




// starts the first scene
go("beforeSnowClicked");

 


