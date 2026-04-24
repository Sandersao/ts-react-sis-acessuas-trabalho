import type { ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({ title, isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return createPortal(
    <>
      <button style={overlayStyle} onClick={onClose}></button>
      <div style={contentStyle}>
        <div className="grid no-wrap">
          <h3 className="titulo">{title}</h3>
          <button
            onClick={onClose}
            className="button-danger"
          >
            X
          </button>
        </div>
        <div style={subContainerStyle}>{children}</div>
      </div>
    </>,
    modalRoot
  );
}

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  left: "0",
  top: "0",
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const contentStyle: React.CSSProperties = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  minWidth: "300px",
  top: "50%",
  left: "50%",
  position: "fixed",
  transform: "translate(-50%, -50%)",
  maxHeight: "calc(80Vh - 40px)",
};

const subContainerStyle: React.CSSProperties = {
  overflowY: "auto",
  maxHeight: "calc(70vh - 1.17em - calc(1em * 2))",
};
