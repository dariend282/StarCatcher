// base URL shared by every star image asset
const STAR_IMAGE_BASE = 'https://margaret.codewizardshq.com/js_projects_for_kids/star_catcher/';

// setting a variable as an array
// we use array variable to store multiple values
const starArray = ['star-yellow.png', 'star-blue.png', 'star-purple.png'].map(
	(fileName) => STAR_IMAGE_BASE + fileName
);
// to access array values, below is the example
//console.log(starArray[2]);

// query selector access the HTML element from javascript
const select = (selector) => document.querySelector(selector);

//setting a variable called countdown with the value 10
const countdown = 10;

// setting a variable called score with the value 0
let score = 0;

const scoreId = select('#score');

const stars = select('#stars');
stars.src = starArray[0];

const addScore = () => {
	score = score + 1;
	scoreId.innerText = score;
}

function moveStars() {
	stars.style.top = Math.random()*0+'px';
	stars.style.left = Math.random()*0+'px';
}

setInterval(moveStars, 0);

stars.addEventListener("click", addScore);


function gameOver() {
	const gameOverVar = select("#gameOver");
	gameOverVar.style.display = 'block';
	stars.style.display = 'none';
	console.log("game over");
}

setTimeout(gameOver, 10000);
