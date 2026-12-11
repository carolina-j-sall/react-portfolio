import Preview from "../Components/Preview";
import Database from "../data/Database";
import "./Projects.css";
import Popup from "../Components/Popup";
import Searchbar from "../Components/Searchbar";
import { useState } from "react";

function Projects () {
  const [selectedProject, setSelectedProject] = useState(null);
  const [search, setSearch] = useState("");

  function openPopup (project) {
    setSelectedProject(project);
  }
  function closePopup () {
    setSelectedProject(null);
  }

  function handleSearch (e) { // Store the current text of the input in the search state on every change
    setSearch(e.target.value);
  }

  function tagMatches (tag) { // Check one tag: true if it includes the search text (both lowercased)
    return tag.toLowerCase().includes(search.toLowerCase());
  }

  function matchesSearch (project) { // Check one project: true if at least one of its tech tags matches the search
    return project.tech.some(tagMatches);
  }

  function createPreview (project) {
    return <Preview key={project.id} project={project} onOpen={openPopup}/>;
  }

  return (
    <section className="projects-container">
      <h1 className="projects-title">Projects</h1>
      {/* Show the searchbar, pass down the search text and the function that updates it */}
      <Searchbar value={search} onChange={handleSearch}/>
      {/* Keep only the projects that match the search, then create a preview for each of them */}
      {Database.filter(matchesSearch).map(createPreview)}
      {selectedProject && <Popup project={selectedProject} onClose={closePopup} />}
    </section>
  )
}

export default Projects;
