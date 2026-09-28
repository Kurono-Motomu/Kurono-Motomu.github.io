import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ProjectCard } from "./components/ProjectCard";
import { projectsData } from "./data/projects";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <Header />

      <main className="projects-section">
        <div className="section-header">
          <span className="section-title">Featured Projects</span>
          <div className="section-line"></div>
        </div>

        <div className="projects-list">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}