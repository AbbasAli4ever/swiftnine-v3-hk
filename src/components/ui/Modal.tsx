"use client";
import React, { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  showCloseButton?: boolean;
  maxWidth?: string; // optional max-width
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  showCloseButton = true,
  maxWidth = "max-w-5xl",
}: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose} // click outside closes modal
    >
      <div
        className={`relative w-[95%] sm:w-[90%] h-auto ${maxWidth} bg-white rounded-xl overflow-hidden shadow-2xl`}
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {/* Close Button */}
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-black hover:text-red-500 transition"
          >
            <X className="h-6 w-6" />
          </button>
        )}

        {children}
      </div>
    </div>
  );
};
