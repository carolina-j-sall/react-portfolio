import Preview from "../Components/Preview";
import Database from "../data/Database";
import "./Projects.css";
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

  function createPreview (project) {
    return <Preview key={project.id} project={project} />;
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
    </section>
  )
}

export default Projects;
