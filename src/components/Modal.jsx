import { useEffect, useId, useRef } from "react";

// Native <dialog>: gives the backdrop, focus trapping and Escape-to-close
const Modal = ({ title, onClose, children }) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog rounded-4 shadow-lg p-4"
      aria-labelledby={titleId}
      // The close event arrives late, so ignore it if the dialog has been reopened
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
    >
      <div className="d-flex justify-content-between align-items-center gap-3 mb-4">
        <h2 id={titleId} className="h4 fw-bold mb-0">
          {title}
        </h2>
        <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
      </div>
      {children}
    </dialog>
  );
};

export default Modal;
