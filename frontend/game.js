export const PLAYERS = [
  { name: 'Mia', initials: 'M' },
  { name: 'Jonas', initials: 'J' },
  { name: 'Leonie', initials: 'L' },
  { name: 'Ben', initials: 'B' },
  { name: 'Samira', initials: 'S' },
];

const FRAMES = 10;

export function scoreGame(rolls) {
  const frames = [];
  let cursor = 0;
  let total = 0;

  for (let frame = 0; frame < FRAMES; frame += 1) {
    if (cursor >= rolls.length) {
      frames.push({ rolls: [], score: null, cumulative: null, complete: false });
      continue;
    }
    const first = rolls[cursor];
    if (frame < 9 && first === 10) {
      // Strike scoring is intentionally the next OpenSpec change.
      frames.push({ rolls: [first], score: null, cumulative: null, complete: false, strike: true });
      cursor += 1;
      continue;
    }
    const second = rolls[cursor + 1];
    if (second === undefined) {
      frames.push({ rolls: [first], score: null, cumulative: null, complete: false });
      continue;
    }
    const spare = first + second === 10 && first !== 10;
    if (frame < 9) {
      if (spare) {
        const bonus = rolls[cursor + 2];
        if (bonus === undefined) {
          frames.push({ rolls: [first, second], score: null, cumulative: null, complete: false, spare: true });
          continue;
        }
        const score = 10 + bonus;
        total += score;
        frames.push({ rolls: [first, second], score, cumulative: total, complete: true, spare: true });
      } else {
        const score = first + second;
        total += score;
        frames.push({ rolls: [first, second], score, cumulative: total, complete: true });
      }
      cursor += 2;
      continue;
    }

    const bonusRoll = spare ? rolls[cursor + 2] : undefined;
    const tenthFrameStrike = first === 10;
    const complete = !tenthFrameStrike && (!spare || bonusRoll !== undefined);
    const score = complete ? first + second + (bonusRoll ?? 0) : null;
    if (complete) total += score;
    frames.push({ rolls: rolls.slice(cursor, cursor + (tenthFrameStrike || spare ? (bonusRoll === undefined ? 2 : 3) : 2)), score, cumulative: complete ? total : null, complete, spare, strike: tenthFrameStrike });
  }
  return { frames, total: frames.every((frame) => frame.complete) ? total : null };
}

export function nextPlayerIndex(games, currentIndex) {
  for (let offset = 1; offset <= games.length; offset += 1) {
    const index = (currentIndex + offset) % games.length;
    if (!games[index].finished) return index;
  }
  return currentIndex;
}

export function rollCompletesFrame(game, pins) {
  if (game.frame < 9) return game.frameRolls.length === 1 ? pins === 10 : true;
  if (game.frameRolls.length === 1) return false;
  if (game.frameRolls.length === 2) return game.frameRolls[0] + game.frameRolls[1] < 10;
  return true;
}
