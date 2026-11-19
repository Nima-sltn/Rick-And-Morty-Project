import React, { useLayoutEffect, useId, useRef } from "react";
import { motion } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ModalProps } from "../types/ui.types";

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  open,
  onClose,
  title,
  ariaLabel,
  children,
  size = "md",
  className = "",
}) => {
  const isModalOpen = Boolean(isOpen ?? open);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  useLayoutEffect(() => {
    if (!isModalOpen) return;
    const dialog = dialogRef.current;
    const previouslyFocusedElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog?.close();
      if (previouslyFocusedElement instanceof HTMLElement && previouslyFocusedElement.isConnected) {
        previouslyFocusedElement.focus();
      }
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  if (!isModalOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-transparent p-4 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      aria-label={ariaLabel}
      aria-labelledby={title ? titleId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}>
      <div className="relative z-10 min-h-full flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.3 }}
          className={`
            pointer-events-auto bg-white dark:bg-gray-800 rounded-xl shadow-2xl
            w-full ${sizeClasses[size] || sizeClasses.md} max-h-[90vh] overflow-hidden
            ${className}
          `}>
          {title && (
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 id={titleId} className="text-xl font-semibold text-gray-900 dark:text-white">
                {title}
              </h2>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          )}

          <div className="p-6 overflow-y-auto">{children}</div>
        </motion.div>
      </div>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Dismiss modal"
        onClick={onClose}
        className="fixed inset-0 h-full w-full cursor-default"
      />
    </dialog>
  );
};

export default Modal;
