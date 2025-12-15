import { v4 as uuidv4 } from "uuid";
import { Options, Orientation, Tile } from "../types";

export function shuffle(items: Array<string>) {
  let currentIndex = items.length,
    randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex > 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [items[currentIndex], items[randomIndex]] = [
      items[randomIndex],
      items[currentIndex],
    ];
  }
}

/**
 * @see https://stackoverflow.com/questions/1527803/generating-random-whole-numbers-in-javascript-in-a-specific-range
 * Returns a random integer between min (inclusive) and max (inclusive).
 * The value is no lower than min (or the next integer greater than min
 * if min isn't an integer) and no greater than max (or the next integer
 * lower than max if max isn't an integer).
 * Using Math.round() will give you a non-uniform distribution!
 */
export function getRandomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getRandomInts(num: number) {
  const result = new Array<number>();

  while (result.length < num) {
    const randInt = getRandomInt(0, 1025);
    if (result.includes(randInt)) {
      continue;
    } else {
      result.push(randInt);
    }
  }

  return result;
}

const alphabet = "abcdefghijklmnopqrstuvwxyz";

export function getRandomLetter(): string {
  return [...alphabet][getRandomInt(0, 25)];
}

export function createGrid(words: string[], options: Options) {
  const longest = Math.max(...words.map((w) => w.length));
  const size = longest + options.buffer;
  const grid = Array.from({ length: size + 1 }, () =>
    Array.from({ length: size + 1 }, () => {
      return {
        letter: getRandomLetter(),
        placeholder: true,
        id: uuidv4(),
      } as Tile;
    })
  );

  words.forEach((word) => {
    let randX = getRandomInt(0, size);
    let randY = getRandomInt(0, size);

    let wasPlaced = false;
    let retryCount = 0;
    while (!wasPlaced && retryCount <= 50) {
      if (!grid[randY][randX].placeholder) {
        randX = getRandomInt(0, size);
        randY = getRandomInt(0, size);
        retryCount++;
        continue;
      }

      const randOrientation =
        options.orientations[
          Math.floor(Math.random() * options.orientations.length)
        ];
      if (randOrientation === Orientation.TopToBottom) {
        let isValid = word.length + randY <= size + 1;
        if (isValid) {
          [...word].forEach((_: string, index: number) => {
            if (!grid[randY + index][randX].placeholder) {
              isValid = false;
              return;
            }
          });
        }

        if (isValid) {
          // TODO: handle reversed
          [...word].forEach((letter: string, index: number) => {
            grid[randY + index][randX] = {
              letter: letter,
              placeholder: false,
              id: uuidv4(),
              backgroundColor: "",
            };
          });
          wasPlaced = true;
        } else {
          retryCount++;
          randX = getRandomInt(0, size);
          randY = getRandomInt(0, size);
          continue;
        }
      } else if (randOrientation === Orientation.LeftToRight) {
        let isValid = word.length + randX <= size + 1;
        if (isValid) {
          [...word].forEach((_: string, index: number) => {
            if (!grid[randY][randX + index].placeholder) {
              isValid = false;
              return;
            }
          });
        }

        if (isValid) {
          // TODO: handle reversed
          [...word].forEach((letter: string, index: number) => {
            grid[randY][randX + index] = {
              letter: letter,
              placeholder: false,
              id: uuidv4(),
              backgroundColor: "",
            };
          });
          wasPlaced = true;
        } else {
          retryCount++;
          randX = getRandomInt(0, size);
          randY = getRandomInt(0, size);
          continue;
        }
      } else if (randOrientation === Orientation.Diagonal) {
        // TODO:
      }
    }

    // console.log("retry count", retryCount, word);
  });

  return grid;
}
