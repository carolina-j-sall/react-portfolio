import Project from "./Project";
import "./Popup.css";

function Popup (props) {
  return (
    <div className="popupOverlay">
      <div className="popupBox">
        <button className="popupClose" onClick={props.onClose}>Close</button>
        <Project project={props.project} />
      </div>
    </div>
  )
}

export default Popup;
