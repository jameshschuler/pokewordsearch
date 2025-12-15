import { useEffect, useState } from "react";
import { colors } from "../constants";
import { Options, SelectedTile, Tile } from "../types";
import { createGrid, shuffle } from "../util";
import { GridTile } from "./GridTile";

interface GridProps {
  difficultyConfig: Options;
  words: string[];
  handleGameComplete: () => void;
}

export function Grid({
  difficultyConfig,
  handleGameComplete,
  words,
}: GridProps) {
  const [selectedTiles, setSelectedTiles] = useState<Map<string, SelectedTile>>(
    new Map()
  );
  const [completedTiles, setCompletedTiles] = useState<Set<string>>(new Set());
  const [started, setStarted] = useState(false);

  const [selectorColor, setSelectorColor] = useState("");
  const [completedWords, setCompletedWords] = useState<Set<string>>(new Set());
  const [gridData, setGridData] = useState<Tile[][]>([[]]);

  useEffect(() => {
    if (words.length === 0) {
      return;
    }

    shuffle(words);

    const gridData = createGrid(words, difficultyConfig);
    setGridData(gridData);
    setSelectorColor(colors[Math.floor(Math.random() * colors.length)]);
  }, [words, difficultyConfig]);

  useEffect(() => {
    if (completedWords.size === words.length && words.length > 0) {
      handleGameComplete();
    }
  }, [handleGameComplete, completedWords, words.length]);

  useEffect(() => {
    setSelectedTiles(new Map());
    setCompletedWords(new Set());
    setCompletedTiles(new Set());
  }, [words]);

  // TODO: snap hovers

  // TODO: use useCallback here?
  const handleTileClick = (id: string, x: number, y: number) => {
    if (completedTiles.has(id)) {
      setSelectorColor(colors[Math.floor(Math.random() * colors.length)]);
      return;
    }

    setStarted(true);
    setSelectedTiles((prev) => {
      const next = new Map(prev);

      next.set(id, { x, y });

      return next;
    });
  };

  const handleMouseUp = () => {
    let isValid = false;
    let word = "";

    const colorSegments = selectorColor.split("-");
    const completedColor = [colorSegments[0], colorSegments[1], "300"].join(
      "-"
    );

    selectedTiles.forEach(({ x, y }: SelectedTile) => {
      const gridTile = gridData[y][x];
      if (gridTile && !gridTile.placeholder) {
        gridTile.backgroundColor = completedColor;
        word += gridTile.letter;
        isValid = true;
      } else {
        isValid = false;
        return;
      }
    });

    // TODO: should reverse count as well? Probably.
    if (isValid && word.length === selectedTiles.size && words.includes(word)) {
      setCompletedTiles((prev) => {
        const next = new Set(prev);

        for (const key of selectedTiles.keys()) {
          next.add(key);
        }

        return next;
      });

      setCompletedWords((prev) => {
        const next = new Set(prev);

        next.add(word);

        return next;
      });
    }

    //
    setSelectorColor(colors[Math.floor(Math.random() * colors.length)]);
    setStarted(false);
    setSelectedTiles(new Map());
  };

  const handleHover = (id: string, x: number, y: number) => {
    if (started) {
      setSelectedTiles((prev) => {
        const next = new Map(prev);

        next.set(id, { x, y });

        return next;
      });
    }
  };

  const handleMouseLeave = () => {
    setStarted(false);
    setSelectedTiles(new Map());
    setSelectorColor(colors[Math.floor(Math.random() * colors.length)]);
  };

  return (
    <section
      style={{
        gridTemplateColumns: `repeat(${gridData[0].length}, minmax(0, 1fr))`,
      }}
      className={`grid border-2 border-black rounded-lg p-8 md:w-3/5 w-full`}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
    >
      {gridData.length !== 0 &&
        gridData.map((tiles: Tile[], yIndex: number) => {
          return (
            <>
              {tiles.map((tile: Tile, xIndex: number) => {
                return (
                  <GridTile
                    key={tile.id}
                    onClick={() => handleTileClick(tile.id, xIndex, yIndex)}
                    onHover={() => handleHover(tile.id, xIndex, yIndex)}
                    selectorColor={selectorColor}
                    isSelected={selectedTiles.has(tile.id)}
                    isCompleted={completedTiles.has(tile.id)}
                    position={{ x: xIndex, y: yIndex }}
                    tile={tile}
                  ></GridTile>
                );
              })}
            </>
          );
        })}
    </section>
  );
}
