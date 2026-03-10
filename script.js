const dino = document.querySelector('.dino');
const gameOver = document.querySelector('.gameOver');
const obstacle = document.querySelector('.obstacle');
const scoreCount = document.querySelector('.scoreCont');
let dinoX, score = 0, scoreCheck = false, gameStatus='start';

document.onkeydown = function (e) {
    console.log("key code is: ", e.key);
    if (e.key == 'ArrowUp') {
        dino.classList.add('animateDino');
        setTimeout(() => {
            dino.classList.remove('animateDino');
        }, 700);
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
        gameStatus='over';
        gameOver.style.visibility = 'visible';
        obstacle.classList.remove('obstacleAnim');
        // if (dx > ox){
        //     console.log(score)
        //     score-=score;
        //     console.log(score)
        //     scoreCount.innerHTML = "Score is: " + score;
        // }

    } else if (dx > ox && scoreCheck) {
        score += 1;
        scoreCheck = false;
        scoreCount.innerHTML = "Your score: " + score;
    }

}, 100);