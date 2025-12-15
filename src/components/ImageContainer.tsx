import { Poke } from "../types";
import { Avatar } from "./Avatar";

interface ImageContainerProps {
  pokes: Poke[];
}

export function ImageContainer({ pokes }: ImageContainerProps) {
  return (
    <div className="flex-1 border-2 border-black rounded-lg p-8 md:w-2/5 w-full">
      <div className="grid grid-cols-2 gap-3 justify-center items-center h-full">
        {pokes.map((poke: Poke) => {
          return (
            <div className="h-32 w-full flex flex-col justify-center items-center">
              <Avatar imageUrl={poke.imageUrl} />
              <p className="mt-3 capitalize">{poke.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
