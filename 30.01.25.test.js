/**
 * @jest-environment jsdom
 */

const setupDom = () => {
  document.body.innerHTML = `
    <div class="main">
      <img id="stars" src="star-yellow.png"/>
    </div>
    <div id="gameOver"><p>Game Over,</p><p>Refresh to play again</p></div>
    <div id="score">0</div>
  `;
};

const loadGame = () => {
  jest.resetModules();
  setupDom();
  return require('./30.01.25.js');
};

let game;
let setTimeoutSpy;
let setIntervalSpy;

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  setTimeoutSpy = jest.spyOn(global, 'setTimeout').mockImplementation(() => 0);
  setIntervalSpy = jest.spyOn(global, 'setInterval').mockImplementation(() => 0);
  game = loadGame();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('initial state', () => {
  test('starArray contains three star image URLs', () => {
    expect(game.starArray).toHaveLength(3);
    game.starArray.forEach((url) => {
      expect(url).toMatch(/^https:\/\/.*star-(yellow|blue|purple)\.png$/);
    });
  });

  test('countdown is 10', () => {
    expect(game.countdown).toBe(10);
  });

  test('score starts at 0', () => {
    expect(game.getScore()).toBe(0);
    expect(document.querySelector('#score').textContent.trim()).toBe('0');
  });
});

describe('addScore', () => {
  test('increments the score by 1', () => {
    game.addScore();
    expect(game.getScore()).toBe(1);
  });

  test('updates the score display element', () => {
    game.addScore();
    game.addScore();
    expect(document.querySelector('#score').innerText).toBe(2);
    expect(game.getScore()).toBe(2);
  });

  test('is called when the star is clicked', () => {
    const stars = document.querySelector('#stars');
    stars.dispatchEvent(new MouseEvent('click'));
    stars.dispatchEvent(new MouseEvent('click'));
    stars.dispatchEvent(new MouseEvent('click'));
    expect(game.getScore()).toBe(3);
  });
});

describe('moveStars', () => {
  test('sets pixel-based top and left positions on the star', () => {
    const stars = document.querySelector('#stars');
    game.moveStars();
    expect(stars.style.top).toMatch(/^\d+(\.\d+)?px$/);
    expect(stars.style.left).toMatch(/^\d+(\.\d+)?px$/);
  });

  test('uses Math.random to position the star', () => {
    const randomSpy = jest.spyOn(Math, 'random');
    game.moveStars();
    expect(randomSpy).toHaveBeenCalledTimes(2);
  });

  test('is scheduled to run on an interval', () => {
    expect(setIntervalSpy).toHaveBeenCalledWith(expect.any(Function), 0);
    const stars = document.querySelector('#stars');
    stars.style.top = '';
    stars.style.left = '';
    const intervalCallback = setIntervalSpy.mock.calls[0][0];
    intervalCallback();
    expect(stars.style.top).not.toBe('');
    expect(stars.style.left).not.toBe('');
  });
});

describe('gameOver', () => {
  test('shows the game over message and hides the star', () => {
    game.gameOver();
    expect(document.querySelector('#gameOver').style.display).toBe('block');
    expect(document.querySelector('#stars').style.display).toBe('none');
  });

  test('logs "game over" to the console', () => {
    game.gameOver();
    expect(console.log).toHaveBeenCalledWith('game over');
  });

  test('is scheduled to fire after 10 seconds', () => {
    expect(setTimeoutSpy).toHaveBeenCalledWith(expect.any(Function), 10000);
    expect(document.querySelector('#gameOver').style.display).not.toBe('block');
    const timeoutCallback = setTimeoutSpy.mock.calls[0][0];
    timeoutCallback();
    expect(document.querySelector('#gameOver').style.display).toBe('block');
    expect(document.querySelector('#stars').style.display).toBe('none');
  });
});
