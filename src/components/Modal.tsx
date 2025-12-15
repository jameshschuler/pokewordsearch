import { PropsWithChildren, forwardRef } from "react";

interface ModalProps {
  title?: string;
  dismissible?: boolean;
  confirmAction?: React.ReactNode;
  denyAction?: React.ReactNode;
}

export function Modal(
  {
    confirmAction,
    denyAction,
    children,
    dismissible = true,
    title,
  }: PropsWithChildren<ModalProps>,
  ref: any
) {
  return (
    <dialog id="modal" className="modal" ref={ref}>
      <div className="modal-box">
        <h3 className="text-center text-2xl font-semibold">{title}</h3>
        <div className="modal-body pt-12 pb-10">{children}</div>
        {/* <ModalActions>{actions}</ModalActions> */}
        <div className="modal-action">
          <form method="dialog" className="flex gap-3">
            {confirmAction ? confirmAction : null}
            {dismissible && (
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
            )}
            {denyAction ? denyAction : null}
          </form>
        </div>
      </div>
    </dialog>
  );
}

export default forwardRef(Modal);
