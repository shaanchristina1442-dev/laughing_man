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

function mouseHover(event){

    if(this.id === "square"){
        if (event.type === "mouseover"){
            this.style.backgroundColor = "green";
        }
        else{
            this.style.backgroundColor = "red";
        }
    }
    if (event.type === "mouseover"){
        this.src = "Orochimaru.jpg";
    }
    else{
        this.src = "laughing_man.jpg";
    }

};




for (let i = 0; i < SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";

    square.addEventListener("mouseover", mouseHover);
    square.addEventListener("mouseout", mouseHover);
    firstSquare.addEventListener("mouseover", mouseHover);
    firstSquare.addEventListener("mouseout", mouseHover);
    box.appendChild(square);
};

function changeColor(event) {
    
    let r = parseInt(Math.random() * 256);
    let g = parseInt(Math.random() * 256);
    let b = parseInt(Math.random() * 256);
    box.style.borderColor = "rgb(" + r + "," + g + "," + b + ")";
};


Array.from(box.children).forEach(
    (event) => {
        let dx = SPEED * (Math.random() * 2-1);
        let dy = SPEED * (Math.random() * 2-1);
        let x = parseInt(event.style.left);
        let y = parseInt(event.style.top);
        setInterval(() => {
            if( x <= 0 || x >= 450){
                dx *= -1;
                changeColor(event);
            };
            if( y <= 0 || y >= 350){
                dy *= -1;
                changeColor(event);
            };
            x = x + dx;
            y = y + dy;
            event.style.left = x + "px";
            event.style.top = y + "px"; 
        }, TIMER_SPEED);
    }
);

