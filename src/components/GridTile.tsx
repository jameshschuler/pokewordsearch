import { Position, Tile } from "../types";

interface GridTileProps {
  selectorColor: string;
  isCompleted: boolean;
  isSelected: boolean;
  position: Position;
  tile: Tile;
  onClick: (tileId: string, x: number, y: number) => void;
  onHover: (tileId: string, x: number, y: number) => void;
}

export function GridTile({
  isCompleted,
  isSelected,
  onClick,
  onHover,
  selectorColor,
  tile,
  position: { x, y },
}: GridTileProps) {
  return (
    <div
      key={tile.id}
      onMouseDown={() => onClick(tile.id, x, y)}
      onMouseEnter={() => onHover(tile.id, x, y)}
      className={`h-[50px] w-[50px] select-none text-xl flex justify-center items-center hover:cursor-pointer hover:border-blue-300 rounded-full
      ${!tile.placeholder && "text-red-500"} 
      ${isCompleted ? tile.backgroundColor : " "}
      ${isSelected && !isCompleted ? selectorColor : " "}
      `}
    >
      {tile.letter}
    </div>
  );
}
