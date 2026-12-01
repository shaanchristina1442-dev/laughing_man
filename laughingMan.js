const SQUARE_COUNT = 10;
const firstSquare = document.querySelector("#square");
const SPEED = 2;
const TIMER_SPEED = 10; 
// first square
//positioning square
firstSquare.style.left = "225px";
firstSquare.style.top = "175px";

//alert for clicking
firstSquare.addEventListener("click", () => {
    alert("You have clicked");
});

// all other squares


let box = document.querySelector("#box");

function mouseOver(event){
    this.src = "Orochimaru.jpg";
};

function mouseOut(event){
    this.src = "laughing_man.jpg";
};

for (let i = 0; i < SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";

    square.addEventListener("mouseover", mouseOver);
    square.addEventListener("mouseout", mouseOut);
    box.appendChild(square);
};

function changeColor() {
    
    let r = parseInt(Math.random() * 256);
    let g = parseInt(Math.random() * 256);
    let b = parseInt(Math.random() * 256);
    box.style.borderColor = "rgb(" + r + "," + g + "," + b + ")";
};


Array.from(box.children).forEach(
    (element) => {
        let dx = SPEED * (Math.random() * 2-1);
        let dy = SPEED * (Math.random() * 2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(() => {
            if( x <= 0 || x >= 450){
                dx *= -1;
                changeColor();
            };
            if( y <= 0 || y >= 350){
                dy *= -1;
                changeColor();
            };
            x = x + dx;
            y = y + dy;
            element.style.left = x + "px";
            element.style.top = y + "px"; 
        }, TIMER_SPEED);
    }
);

