import { Link } from "react-router-dom";

function Header () {
	return (
		<>
			<nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/project">Project</Link></li>
          <li><Link to="/test">Test code</Link></li>
        </ul>
      </nav>
		</>
	)
}

export default Header;
