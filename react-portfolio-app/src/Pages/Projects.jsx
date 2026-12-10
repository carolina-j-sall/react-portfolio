import Preview from "../Components/Preview";
import Database from "../data/Database";
import "./Projects.css";
import Popup from "../Components/Popup";
import { useState } from "react";

function Projects () {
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
      {Database.map(createPreview)}
      {selectedProject && <Popup project={selectedProject} onClose={closePopup} />}
    </section>
  )
}

export default Projects;
