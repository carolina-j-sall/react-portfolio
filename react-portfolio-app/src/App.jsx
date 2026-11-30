import "./index.css"
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from "./Components/Header";
import Home from "./Pages/Home";
import Projects from "./Pages/Projects";
import ProjectTemplate from "./Pages/ProjectTemplate";

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />}/>
        <Route path="/project" element={<ProjectTemplate />} />
      </Routes>
    </BrowserRouter>
    </>
  )
};

export default App
