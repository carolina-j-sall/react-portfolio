import "./Project.css";

function Project (props) {
  function createTag (tag) {
    return (
      <span className="projectTag" key={tag}>
        {tag}
      </span>
    )
  }

  return (
    <article className="projectArticle">
      <img src={props.project.screenshot} alt={props.project.title} className="projectFullImg"/>
      <div className="projectContainer">
        <h1 className="projectTitle">{props.project.title}</h1>
        <p className="projectDesc">{props.project.summary}</p>
        <aside className="projectDetails">
          <p className="projectRole">Role: {props.project.role}</p>
          <p className="projectTags">{props.project.tech.map(createTag)}</p>
          <a href={props.project.link} target="_blank" className="btn projectBtn">Project link</a>
        </aside>
        <p className="projectChallenges">{props.project.challenges}</p>
        <p className="projectText">{props.project.solution}</p>
        <p className="projectLessons">{props.project.learned}</p>
      </div>
    </article>
  )
}

export default Project;
