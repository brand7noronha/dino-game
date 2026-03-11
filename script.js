const dino = document.querySelector('.dino');
const gameOver = document.querySelector('.gameOver');
const obstacle = document.querySelector('.obstacle');
const scoreCount = document.querySelector('.scoreCont');
let dinoX, score = 0, scoreCheck = false, aniDur, newDur;
const audioGameOver = new Audio('assets/trex-sound.mp3');
const audiojmp = new Audio('assets/jump24.wav');
const bgmusic = new Audio('assets/game-background-music.wav');

bgmusic.play();



document.onkeydown = function (e) {
    console.log("key code is: ", e.key);
    if (e.key == 'ArrowUp') {
        dino.classList.add('animateDino');
        setTimeout(() => {
            dino.classList.remove('animateDino');
        }, 700);
        audiojmp.play();
    }
    if (e.key == 'ArrowRight') {
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = (dinoX + 250) + "px";
    }
    if (e.key == 'ArrowLeft') {
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = (dinoX - 250) + "px";
    }
}


setInterval(() => {
    // setTimeout(() => {
    // }, 1000);
    // bgmusic.play();
    // for dino
    dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
    dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('bottom'));

    // for obstacle
    ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));
    oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('bottom'));

    // calculating the offset of both of them
    offsetX = Math.abs(dx - ox);
    offsetY = Math.abs(dy - oy);

    // console.log(offsetX, offsetY);

    console.log(ox, dx);
    if (ox > dx) {
        scoreCheck = true;
    }

    if (offsetX < 100 && offsetY < 50) {
        // gameStatus = 'over';
        gameOver.style.visibility = 'visible';
        obstacle.classList.remove('obstacleAnim');
        // if (dx > ox){
        //     console.log(score)
        //     score-=score;
        //     console.log(score)
        //     scoreCount.innerHTML = "Score is: " + score;
        // }

        // setTimeout(() => {   
        //     bgmusic.pause();
        // }, 1000);
        crash = true;
        audioGameOver.play();
        setTimeout(() => {
            audioGameOver.pause()
            bgmusic.pause();
        }, 5000);
        
        

    } else if (dx > ox && scoreCheck) {
        score += 1;
        scoreCheck = false;
        scoreCount.innerHTML = "Your score: " + score;
        setTimeout(() => {
            aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));
            newDur = aniDur - 0.1;
            obstacle.style.animationDuration = newDur + 's';
        }, 500);
    }

}, 100);