import { PropsWithChildren } from "react";

interface BoxProps {}

export default function Box({ children }: PropsWithChildren<BoxProps>) {
  return (
    <div
      className={`border border-black flex rounded-xl justify-between items-center flex-col gap-4 w-1/2 min-h-[400px] p-12 relative`}
    >
      {children}
    </div>
  );
}
