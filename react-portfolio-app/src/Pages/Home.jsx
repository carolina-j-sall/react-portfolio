import Preview from "../Components/Preview";
import Database from "../data/Database";

function Home () {
  function createPreview (project) {
    return <Preview key={project.id} project={project} />;
  }

  return (
    <div>
      <h1><span className="blue">Carolina J. Säll</span> - 
        <br />A designer and developer.</h1>
      <h2>Projects</h2>
      {Database.map(createPreview)}
    </div>
  )
}

export default Home;
