// setting a variable as an array
// we use array variable to store multiple values 
const starArray =  ['https://margaret.codewizardshq.com/js_projects_for_kids/star_catcher/star-yellow.png', 'https://margaret.codewizardshq.com/js_projects_for_kids/star_catcher/star-blue.png',  'https://margaret.codewizardshq.com/js_projects_for_kids/star_catcher/star-purple.png'];
// to access array values, below is the example
//console.log(starArray[2]);

//setting a variable called countdown with the value 10
const countdown = 10;

// setting a variable called score with the value 0
let score = 0;

// looks up an HTML element and fails loudly if it is missing,
// instead of returning null and causing confusing errors later
function getRequiredElement(selector) {
	const element = document.querySelector(selector);
	if (element === null) {
		throw new Error('Required element "' + selector + '" was not found in the page');
	}
	return element;
}

// query selector access the HTML element from javascript
const scoreId = getRequiredElement('#score');

const stars = getRequiredElement("#stars");

// report star image loading failures instead of silently showing a broken image
stars.addEventListener("error", () => {
	console.error('Failed to load star image: ' + stars.src);
});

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
	const gameOverVar = getRequiredElement("#gameOver");
  gameOverVar.style.display = 'block';
  stars.style.display = 'none';
  console.log("game over");
}

setTimeout(gameOver, 10000);
