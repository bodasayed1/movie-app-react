import { useEffect } from "react";

// A popup window used for the trailer and the gallery images
const Modal = ({ label, onClose, children }) => {
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    // Stop the page behind the popup from scrolling
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
    >
      {/* stopPropagation keeps a click on the content from closing the popup */}
      <div
        className="w-full max-w-5xl animate-pop"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="mb-3 ml-auto block cursor-pointer rounded-full border border-amber-300/60 px-4 py-2 text-sm font-semibold text-amber-300 transition-all hover:bg-amber-300 hover:text-black"
        >
          Close ✕
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
