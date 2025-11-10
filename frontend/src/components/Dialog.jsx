import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const dialog = forwardRef(function Dialog({ children }, ref) {
  const dialog = useRef();
  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
    close() {
      dialog.current.close();
    },
  }));
  return createPortal(
    <>
      <dialog ref={dialog}>{children}</dialog>
    </>,
    document.getElementById("model")
  );
});

export default dialog;
