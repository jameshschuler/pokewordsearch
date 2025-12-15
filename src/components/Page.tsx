import { PropsWithChildren } from "react";

interface PageProps {}

export default function Page({ children }: PropsWithChildren<PageProps>) {
  return (
    <div className="h-full flex justify-center items-center p-12">
      {children}
    </div>
  );
}
