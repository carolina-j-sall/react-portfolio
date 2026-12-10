import React from "react";

function PopupWindow ({title, info, onClick}) {
  return (
    <div>
      <h1>{title}</h1>
      <p>{info}</p>
      <button onClick={onClick}>
        Close window
      </button>
    </div>
  );
};

export default PopupWindow;
