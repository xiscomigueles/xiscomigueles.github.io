import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const projectTechnologies = {
	es: {
		FoodCheck: "Python · Django · PWA",
		Phonetic: "Python · Django · Comercio electrónico",
		"Project REMORY": "Ingeniería de requisitos · UML",
		Decide: "Python · Django · Voto electrónico",
		Dwarf: "Java · Spring · JSP",
		"Feria CBD": "Python · Django · MongoDB",
		"Gus Gus": "Unity · C#",
		"Let me in Piss": "Unity · C# · Game Jam",
		Static: "Godot · GDScript · Game Jam",
	},
	en: {
		FoodCheck: "Python · Django · PWA",
		Phonetic: "Python · Django · E-commerce",
		"Project REMORY": "Requirements engineering · UML",
		Decide: "Python · Django · Electronic voting",
		Dwarf: "Java · Spring · JSP",
		"Feria CBD": "Python · Django · MongoDB",
		"Gus Gus": "Unity · C#",
		"Let me in Piss": "Unity · C# · Game Jam",
		Static: "Godot · GDScript · Game Jam",
	},
};

const getProjectMark = (title) =>
	title
		.split(/\s+/)
		.map((word) => word[0])
		.join("")
		.slice(0, 2);

const ProjectsSection = ({ projects }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<section className="portfolio-panel" id="proyectos">
			<div className="portfolio-kicker">{copy.projectEyebrow}</div>
			<h2>{copy.projects}</h2>
			<p className="portfolio-section-intro">{copy.projectIntro}</p>
			<div className="portfolio-project-grid">
				{projects.map((project, index) => (
					<article className="portfolio-project-card" key={project.title}>
						<div className="portfolio-project-top">
							<span>{String(index + 1).padStart(2, "0")}</span>
							<span className="portfolio-project-mark">
								{getProjectMark(project.title)}
							</span>
						</div>
						<h3>{project.title}</h3>
						<p>{project.description}</p>
						<div className="portfolio-tags">
							{projectTechnologies[language][project.title]}
						</div>
						{project.link && project.link !== "#" ? (
							<a href={project.link} target="_blank" rel="noreferrer">
								{project.linkText || copy.projectLink} ↗
							</a>
						) : (
							<span className="portfolio-private-repo">{copy.privateRepo}</span>
						)}
					</article>
				))}
			</div>
		</section>
	);
};

export default ProjectsSection;
