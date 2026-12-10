import "./Preview.css"

function Preview (props) {
  function createTag (tag) {
    return (
      <span className="previewTag" key={tag}>
        {tag}
      </span>
    )
  }

   return (
		<div className="previewCard">
			<img src={props.project.screenshot} alt={props.project.title} className="previewImg"/>
			<p className="previewTags">{props.project.tech.map(createTag)}</p>
      <h2 className="previewTitle">{props.project.title}</h2>
			<p className="previewDesc">{props.project.summary}</p>
      <button className="btn previewBtn">Read more</button>
		</div>
	)
};

export default Preview;
