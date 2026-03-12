// import React from "react";

// interface PopupProps {
//   message: string;
// }
// const Popup: React.FC<PopupProps> = ({ message }) => {
//   const popupRef = React.createRef<HTMLDivElement>();
//   React.useEffect(() => {
//     const timer = setTimeout(() => {
//       popupRef.current?.remove();
//     }, 1000000000);
//     return () => {
//       clearTimeout(timer);
//     };
//   }, []);
//   return (
//     <div ref={popupRef} className="popup">
//       {message}
//     </div>
//   );
// };

// export default Popup;


import React from "react";
import { IoClose } from "react-icons/io5";

interface PopupProps {
  message: string;
  onClose?: () => void;
  autoHide?: boolean;
  duration?: number;
}

const Popup: React.FC<PopupProps> = ({ 
  message, 
  onClose, 
  autoHide = true, 
  duration = 3000 
}) => {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        if (onClose) {
          onClose();
        } else {
          setVisible(false);
        }
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [autoHide, onClose, duration]);

  if (!visible) return null;

  return (
    <div className="popup">
      <span className="popup__msg">{message}</span>
      {onClose && (
          <IoClose aria-label="close" onClick={onClose} className="popup__close" />
      )}
    </div>
  );
};

export default Popup;

