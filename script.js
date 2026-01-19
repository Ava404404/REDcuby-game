window.addEventListener("keydown", function(e) {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
    }
});

let gameStart = false;
let score = 5;
let lives = 5;

window.onload = () => {

    const menuScreen = document.getElementById("menuScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const startGameBtn = document.getElementById("startGameBtn");
const restartBtn = document.getElementById("restartBtn");

startGameBtn.addEventListener("click", () => {
    menuScreen.style.display = "none";
    gameScreen.style.display = "block";
    gameStart = true;
});

restartBtn.addEventListener("click", () => {
    location.reload();
});

   
    
    
    
    const scoreDisplay = document.getElementById("score_val");
    scoreDisplay.textContent = score;
    
    
    const livesDisplay = document.getElementById("lives");
     
    function updateLives() {
        livesDisplay.textContent = "❤️".repeat(lives);

     
    }
    updateLives();

    const startButton = document.getElementById("startButton");
   
   
    startButton.addEventListener("click",() => {
        startButton.style.display = "none";
        gameStart = true;

    });

    document.addEventListener("keydown", (e) => {
        if(!gameStart) return;
        console.log("touche préssée :", e.key);

    });




    const REDcuby = document.querySelector("#REDcuby");
    const greenmonster = document.querySelector("#greenmonster");

    let x = 100;
    let y = 1;
    let isJumping = false;

    document.addEventListener("keydown", (e) => {

        // Déplacement droite
        if (e.key === "ArrowRight") {
            x += 10;
            REDcuby.style.left = x + "px";
        }

        // Déplacement gauche
        if (e.key === "ArrowLeft") {
            x -= 10;
            REDcuby.style.left = x + "px";
        }

        // Saut
        if (e.key === " " && !isJumping) {
            isJumping = true;
            jump();
        }
        if (checkCollision()) {
            lives -= 1;
            updateLives();

    score -= 1;  
    scoreDisplay.textContent = score;

   if (lives <= 0) {
    gameStart = false;
    gameScreen.style.display = "none";
    gameOverScreen.style.display = "flex";
    return;
} else {
    resetPosition();
}

}
function resetPosition() {
    x = 100;
    y = 1;
    REDcuby.style.left = x + "px";
    REDcuby.style.bottom = y + "px";


}
    


      
      });

    function jump() {
        let jumpHeight = 0;

        let upInterval = setInterval(() => {
            if (jumpHeight >= 500) {
                clearInterval(upInterval);

                let downInterval = setInterval(() => {
                    if (jumpHeight <= 0) {
                        clearInterval(downInterval);
                        isJumping = false;
                        y= 1;
                        REDcuby.style.bottom = y + "px"
                   
                      } else {
                        jumpHeight -= 8;
                        y -= 8;
                        REDcuby.style.bottom = y + "px";
                    }
                }, 20);

            } else {
                jumpHeight += 10;
                y += 10;  
                REDcuby.style.bottom = y + "px";
            }
        }, 20);
    }

    // 👉 Collision entre REDcuby et greenmonster
    function checkCollision() {
        const cubyRect = REDcuby.getBoundingClientRect();
        const monsterRect = greenmonster.getBoundingClientRect();

        return !(
            cubyRect.right < monsterRect.left ||
            cubyRect.left > monsterRect.right ||
            cubyRect.bottom < monsterRect.top ||
            cubyRect.top > monsterRect.bottom
        );
    }



   
document.addEventListener("keyup", (event) => {

  let house = document.getElementById("house");
  console.log(house);

  let greenmonster = document.getElementById("greenmonster");
  console.log(greenmonster);

  let REDcuby = document.getElementById("REDcuby");
  console.log(REDcuby);

  if (event.key === "ArrowLeft") {
      console.log("Flèche gauche relâchée");
  }

  if (event.key === "ArrowRight") {
      console.log("Flèche droite relâchée");
  }

});


{
  
let Image = document.querySelector('.background');
Image.style.display="block";
let score_val = document.querySelector('score_val');
let message = document.querySelector('message');
let score_title = document.querySelector('.score_title');
 

let game_state = 'start'; 
let MessageChannel = document.querySelector('.message');

}

}
