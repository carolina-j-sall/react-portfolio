import Project from "../Components/Project";
import Database from "../data/Database";

function ProjectTemplate () {

  return (
    <div>
      <h2>Project template page</h2>
      <Project project={Database[0]} />
    </div>
  )
}

export default ProjectTemplate;
