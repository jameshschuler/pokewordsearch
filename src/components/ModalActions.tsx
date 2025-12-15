import { PropsWithChildren } from "react";

interface ModalActionsProps {}

export default function ModalActions({
  children,
}: PropsWithChildren<ModalActionsProps>) {
  return (
    <div className="modal-action">
      <form method="dialog" className="flex gap-3">
        {children}

        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
          ✕
        </button>
        <button className="btn" onClick={() => console.log("on close")}>
          Close
        </button>
      </form>
    </div>
  );
}
