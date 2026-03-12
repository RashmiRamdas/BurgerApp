import { createPortal } from "react-dom";

interface OverlayProps {
  children: React.ReactNode;
  customDomNode?: HTMLElement;
}

const Overlay: React.FC<OverlayProps> = ({ children, customDomNode }) => {
  return (
    <>
      {createPortal(
        <div className="overlay">{children}</div>,
        customDomNode ? customDomNode : document.body
      )}
    </>
  );
};

export default Overlay;
