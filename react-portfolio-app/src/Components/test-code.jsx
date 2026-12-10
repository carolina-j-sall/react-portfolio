import { useState } from "react";
import PopupWindow from "./test-popup";

function testCode () {
  const [count, setCount] = useState(0);
  const [popupInfo, setPopupInfo] = useState({
    title: "This is a window with information", 
    info: "This is the information",
  });
  const [isOpen, setIsOpen] = useState(false);
  const closePopup = () => {
    setIsOpen(false);
  }
  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open popup</button>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count +1)}>Increase</button>
      <button onClick={() => setCount(count -1)}>Decrease</button>
      {isOpen && (
        <PopupWindow title = {popupInfo.title} info = {popupInfo.info} onClick={closePopup}/>
      )}
    </div>
  )
};

export default testCode;
