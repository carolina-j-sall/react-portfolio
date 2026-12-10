import Preview from "../Components/Preview";
import Database from "../data/Database";
import "./Projects.css";
import Popup from "../Components/Popup";
import { useState } from "react";

function Projects () {
  const [preview, setPreview] = useState(false); // useState hook for toggle preview state, default set to false = not display
  const togglePreview = () => { // toggle between false and true
    if (preview) {
      setPreview(false);
    } else {
      setPreview(true);
    }
  }
  
  const [selectedProject, setSelectedProject] = useState(null);
  function openPopup (project) {
    setSelectedProject(project);
  }
  function closePopup () {
    setSelectedProject(null);
  }

  function createPreview (project) {
    return <Preview key={project.id} project={project} onOpen={openPopup}/>;
  }

  return (
    <section className="projects-container">
      <h1 className="projects-title">Projects</h1>
      <button className="prev-projects" onClick={togglePreview}>Preview projects</button>
      {preview ? ( // the div wrapped in a ternary to display or not display
        <div>
          <hr />
          {Database.map(createPreview)}
        </div>
      ) : ""}
      {selectedProject && <Popup project={selectedProject} onClose={closePopup} />}
    </section>
  )
}

export default Projects;
