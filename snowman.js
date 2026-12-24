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
let snowBall2Size = 10;
let snowBall3Size = 10;
let isDraggingCarrot = false;
let isDraggingStick1 = false;
let isDraggingStick2 = false;
let isDraggingScarf = false;
let isDraggingEyes = false;

// Starting objects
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

const snowBG = add([
    rect(400, 65),
    pos(0, 335),
    color(rgb(235, 237, 221)),
    z(1),
    stay()
]);


// Hides the snowball to start
snowball1.hidden = true;

// Scene 1
scene("beforeSnowClicked", () => {
    const snow = add([
    rect(400, 65),
    pos(0, 335),
    color(rgb(235, 237, 221)),
    area(),
    z(2)
])
const text1 = add([
    text("Click the snow to make a snowball!", {
        size: 17
    }),
    pos(15, 25)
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

// Scene 2
scene("afterSnowClicked", () => {
    const text2 = add([
        text("Press 'SPACE' to size your snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])

    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball1.pos = mousePos();
        }
        snowball1.onMousePress(() => {
            if(snowball1.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingSnowball = false;
})
snowball1.onKeyDown("space", () => {
    snowBall1Size = snowBall1Size + 0.2;
})
onUpdate(() => {
    snowball1.radius = snowBall1Size;
})
snowball1.onKeyRelease("space", () => {
    go("dragSnowball")
})
});

// Scene 3
scene("dragSnowball", () => {
    const text3 = add([
        text("Drag the snowball around to place it\npress 'C' to confirm", {
            size: 17
        }),
        pos(15, 25)
    ])
    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball1.pos = mousePos();
        }
        snowball1.onMousePress(() => {
            if(snowball1.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
}) 
    onMouseRelease(() => {
    isDraggingSnowball = false;
})

onKeyPress("c", () => {
    go("nextSnowball")
})
});

// Scene 4
scene("nextSnowball", () => {
    const text4 = add([
        text("Great! Now its time to make\nanother snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])
    wait(2, () => {
        go("secondSnowball")
    })
});

// Scene 5
   scene("secondSnowball", () => {
    const text5 = add([
        text("Click the snow to make a snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])
    const snow = add([
    rect(400, 65),
    pos(0, 335),
    color(rgb(235, 237, 221)),
    area(),
    z(2)
])
    const snowball2 = add([
    circle(10),
    pos(200, 350),
    "snowball",
    color(rgb(235, 237, 221)),
    outline(4),
    area(),
    z(6),
    stay()
]);
isSnowClicked = false;
snowball2.hidden = true;

if(!isSnowClicked) {
    snow.onMousePress(() => {
            isSnowClicked = true;
            if(snow.isHovering()) {
                isDraggingSnowball = true;
                snowball2.hidden = false;
                go("afterSnowClicked2", snowball2)
            }
        })
    }
    onUpdate(() => {
if(isDraggingSnowball) {
    snowball2.pos = mousePos();
}
})
onMouseRelease(() => {
    isDraggingSnowball = false;
})
    }); 

// Scene 6
    scene("afterSnowClicked2", (snowball2) => {
    const text2 = add([
        text("Press 'SPACE' to size your snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])
    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball2.pos = mousePos();
        }
        snowball2.onMousePress(() => {
            if(snowball2.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
    })
     
    onMouseRelease(() => {
    isDraggingSnowball = false;
})
snowball2.onKeyDown("space", () => {
    snowBall2Size = snowBall2Size + 0.2;
})
onUpdate(() => {
    snowball2.radius = snowBall2Size;
})
snowball2.onKeyRelease("space", () => {
    go("dragSnowball2", snowball2)
})
});

// Scene 7
scene("dragSnowball2", (snowball2) => {
    const text7 = add([
        text("Drag the snowball around to place it\npress 'C' to confirm", {
            size: 17
        }),
        pos(15, 25)
    ])
    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball2.pos = mousePos();
        }
        snowball2.onMousePress(() => {
            if(snowball1.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
}) 
    onMouseRelease(() => {
    isDraggingSnowball = false;
})
onKeyPress("c", () => {
    go("nextSnowball2")
})
}); 

// Scene 8
scene("nextSnowball2", () => {
    const text8 = add([
        text("Great! Now its time to make\nour final snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])
    wait(2, () => {
        go("thirdSnowball")
    })
});

// Scene 9
scene("thirdSnowball", () => {
    const text9 = add([
        text("Click the snow to make a snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])
    const snowball3 = add([
    circle(10),
    pos(200, 350),
    "snowball",
    color(rgb(235, 237, 221)),
    outline(4),
    area(),
    z(6),
    stay()
]);
isSnowClicked = false;
snowball3.hidden = true;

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
                snowball3.hidden = false;
                go("afterSnowClicked3", snowball3)
            }
        })
    }
    onUpdate(() => {
if(isDraggingSnowball) {
    snowball3.pos = mousePos();
}
})
onMouseRelease(() => {
    isDraggingSnowball = false;
})
});

// Scene 10
scene("afterSnowClicked3", (snowball3) => {
    const text10 = add([
        text("Press 'SPACE' to size your snowball!", {
            size: 17
        }),
        pos(15, 25)
    ])
    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball3.pos = mousePos();
        }
        snowball3.onMousePress(() => {
            if(snowball3.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingSnowball = false;
})
snowball3.onKeyDown("space", () => {
    snowBall3Size = snowBall3Size + 0.2;
})
onUpdate(() => {
    snowball3.radius = snowBall3Size;
})
snowball3.onKeyRelease("space", () => {
    go("dragSnowball3", snowball3)
})
});

// Scene 11
scene("dragSnowball3", (snowball3) => {
    const text11 = add([
        text("Drag the snowball around to place it\npress 'C' to confirm", {
            size: 17
        }),
        pos(15, 25)
    ])
    onUpdate(() => {
        if(isDraggingSnowball) {
            snowball3.pos = mousePos();
        }
        snowball3.onMousePress(() => {
            if(snowball1.isHovering()) {
                isDraggingSnowball = true;
            }
        }) 
}) 
    onMouseRelease(() => {
    isDraggingSnowball = false;
})

onKeyPress("c", () => {
    go("decorateSnowman")
})
});

// Loads sprites
loadSprite("carrot", "carrot.png");
loadSprite("stick1", "stick1.png");
loadSprite("stick2", "stick2.png");
loadSprite("scarf", "scarf.png");
loadSprite("eyes", "eyes.png");

// Scene 12
scene("decorateSnowman", () => {
    const carrot = add([
    sprite("carrot"),
    pos(15, 100),
    z(10),
    area(),
    anchor("center"),
    stay()
    ])
    const stick1 = add([
        sprite("stick1"),
        pos(15, 160),
        z(10),
        area(),
        anchor("center"),
        stay()
    ])
    const stick2 = add([
        sprite("stick2"),
        pos(15, 240),
        z(10),
        area(),
        anchor("center"),
        stay()
    ])
    const scarf = add([
        sprite("scarf"),
        pos(15, 300),
        z(10),
        area(),
        anchor("center"),
        stay()
    ])
    const eyes = add([
        sprite("eyes"),
        pos(15, 365),
        z(10),
        area(),
        anchor("center"),
        stay()
    ])

    const text12 = add([
        text("Drag the pieces around to decorate\nyour snowman.\nOnce finished, press 'C'", {
            size: 17
        }),
        pos(15, 25)
    ])

    onUpdate(() => {
        if(isDraggingCarrot) {
            carrot.pos = mousePos();
        }
        carrot.onMousePress(() => {
            if(carrot.isHovering()) {
                isDraggingCarrot = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingCarrot = false;
})

onUpdate(() => {
        if(isDraggingStick1) {
            stick1.pos = mousePos();
        }
        stick1.onMousePress(() => {
            if(stick1.isHovering()) {
                isDraggingStick1 = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingStick1 = false;
})

onUpdate(() => {
        if(isDraggingStick2) {
            stick2.pos = mousePos();
        }
        stick2.onMousePress(() => {
            if(stick2.isHovering()) {
                isDraggingStick2 = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingStick2 = false;
})

onUpdate(() => {
        if(isDraggingScarf) {
            scarf.pos = mousePos();
        }
        scarf.onMousePress(() => {
            if(scarf.isHovering()) {
                isDraggingScarf = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingScarf = false;
})

onUpdate(() => {
        if(isDraggingEyes) {
            eyes.pos = mousePos();
        }
        eyes.onMousePress(() => {
            if(eyes.isHovering()) {
                isDraggingEyes = true;
            }
        }) 
    })
    onMouseRelease(() => {
    isDraggingEyes = false;
})

onKeyPress("c", () => {
    go("done")
})
});

// Scene 13
scene("done", () => {
    const text13= add([
        text("Yay! You're now finished with your\nsnowman! Hope you enjoyed building\na snowman <3", {
            size: 17
        }),
        pos(15, 25)
    ])
});

// starts the first scene
go("beforeSnowClicked");