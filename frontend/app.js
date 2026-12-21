import { PLAYERS, rollCompletesFrame, scoreGame, nextPlayerIndex } from './game.js';

const games = PLAYERS.map((player) => ({ ...player, rolls: [], frame: 0, frameRolls: [], finished: false }));
let activeIndex = 0;
const history = [];

const headers = document.querySelector('#frame-headers');
for (let frame = 1; frame <= 10; frame += 1) {
  const cell = document.createElement('th');
  cell.textContent = String(frame).padStart(2, '0');
  headers.append(cell);
}
const totalHeader = document.createElement('th');
totalHeader.textContent = 'TOTAL';
totalHeader.className = 'total-frame';
headers.append(totalHeader);

function render() {
  const current = games[activeIndex];
  document.querySelector('#current-player').textContent = current.name;
  document.querySelector('#player-avatar').textContent = current.initials;
  const turnDescription = current.frame === 9 && current.frameRolls.length === 2
    ? 'Your bonus roll'
    : current.frameRolls.length === 0
      ? 'Your first roll'
      : 'Your second roll';
  document.querySelector('#turn-caption').textContent = current.finished
    ? 'Game complete'
    : `${turnDescription} · Frame ${current.frame + 1}`;
  document.querySelector('#frame-label').textContent = current.finished
    ? 'GAME COMPLETE'
    : `FRAME ${String(current.frame + 1).padStart(2, '0')} / 10`;
  const pinMaximum = current.frameRolls.length === 0 || current.frame === 9 && current.frameRolls.reduce((sum, pins) => sum + pins, 0) >= 10
    ? 10
    : 10 - current.frameRolls.reduce((sum, pins) => sum + pins, 0);
  const input = document.querySelector('#pins-input');
  input.max = String(pinMaximum);
  document.querySelector('#pins-left').textContent = String(pinMaximum);
  document.querySelector('#pin-track-fill').style.width = `${(10 - pinMaximum) * 10}%`;
  document.querySelector('#record-roll').disabled = current.finished;
  document.querySelector('#undo-roll').disabled = history.length === 0;

  const body = document.querySelector('#score-rows');
  body.replaceChildren();
  for (const [playerIndex, game] of games.entries()) {
    const scored = scoreGame(game.rolls);
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    nameCell.className = `player-name${playerIndex === activeIndex && !game.finished ? ' active-player' : ''}`;
    const badge = document.createElement('span');
    badge.textContent = game.initials;
    nameCell.append(badge, document.createTextNode(game.name));
    row.append(nameCell);
    scored.frames.forEach((frame, frameIndex) => {
      const cell = document.createElement('td');
      if (playerIndex === activeIndex && frameIndex === game.frame && !game.finished) cell.classList.add('active-frame');
      const box = document.createElement('div');
      box.className = 'frame-box';
      box.textContent = frame.rolls.map((pins) => pins === 10 ? 'X' : String(pins)).join('  ');
      if (frame.spare && frameIndex < 9 && frame.rolls.length > 1) box.textContent = `${frame.rolls[0]}  /`;
      const score = document.createElement('strong');
      score.className = 'frame-score';
      score.textContent = frame.cumulative === null ? '·' : String(frame.cumulative);
      cell.append(box, score);
      row.append(cell);
    });
    const total = document.createElement('td');
    total.className = 'total-frame';
    total.innerHTML = `<span class="frame-box">TOTAL</span><strong class="frame-score">${scored.total === null ? '·' : scored.total}</strong>`;
    row.append(total);
    body.append(row);
  }
  document.querySelector('#status-message').textContent = games.every((game) => game.finished) ? 'All five games are complete. Well played!' : '';
}

document.querySelector('#record-roll').addEventListener('click', () => {
  const game = games[activeIndex];
  const input = document.querySelector('#pins-input');
  const pins = Number(input.value);
  const max = Number(input.max);
  if (input.value === '' || !Number.isInteger(pins) || pins < 0 || pins > max) {
    document.querySelector('#status-message').textContent = `Enter a number between 0 and ${max}.`;
    input.focus();
    return;
  }
  history.push({ playerIndex: activeIndex, activeIndex, frame: game.frame, finished: game.finished });
  game.rolls.push(pins);
  game.frameRolls.push(pins);
  document.querySelector('#status-message').textContent = '';
  if (rollCompletesFrame(game, pins)) {
    game.frame += 1;
    game.frameRolls = [];
    if (game.frame >= 10) game.finished = true;
    if (games.some((entry) => !entry.finished)) activeIndex = game.finished ? games.findIndex((entry) => !entry.finished) : nextPlayerIndex(games, activeIndex);
  }
  input.value = '';
  render();
  if (!games.every((entry) => entry.finished)) input.focus();
});

document.querySelector('#undo-roll').addEventListener('click', () => {
  const action = history.pop();
  if (!action) return;
  const previous = games[action.playerIndex];
  previous.rolls.pop();
  previous.frameRolls.pop();
  previous.frame = action.frame;
  previous.finished = action.finished;
  activeIndex = action.activeIndex;
  render();
});

document.querySelector('#reset-game').addEventListener('click', () => {
  history.length = 0;
  for (const game of games) Object.assign(game, { rolls: [], frame: 0, frameRolls: [], finished: false });
  activeIndex = 0;
  const input = document.querySelector('#pins-input');
  input.value = '';
  document.querySelector('#status-message').textContent = 'A new game has started.';
  render();
  input.focus();
});

document.querySelector('#pins-input').addEventListener('input', () => {
  document.querySelector('#status-message').textContent = '';
});

document.querySelector('#pins-input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.isComposing && !event.repeat) {
    event.preventDefault();
    document.querySelector('#record-roll').click();
  }
});

render();
