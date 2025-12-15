import { useState } from "react";

const colors = ["red", "blue", "green"];

export function useColorSelector() {
  const formatColor = (color: string) => `bg-${color}-400`;

  const [selectorColor, setSelectorColor] = useState(
    formatColor(colors[Math.floor(Math.random() * colors.length)])
  );

  function nextColor() {
    const randColor = colors[Math.floor(Math.random() * colors.length)];
    setSelectorColor(formatColor(randColor));
  }

  return { nextColor, selectorColor };
}
