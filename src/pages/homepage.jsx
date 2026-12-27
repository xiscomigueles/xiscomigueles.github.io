import React, { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

import NavBar from "../components/common/navBar";
import LanguageContext from "../LanguageContext";
import SEO from "../data/seo";
import translations from "../data/translations";

import "./styles/homepage.css";

const copy = {
	es: {
		profile: "Perfil profesional",
		experience: "Experiencia laboral",
		projects: "Proyectos destacados",
		education: "Formación y cursos",
		about: "Sobre mí",
		contact: "Contacto",
		available: "Desarrollador full-stack",
		intro: "Hola, soy",
		stats: ["Empresas", "Proyectos", "Cursos"],
		projectLink: "Ver proyecto",
		privateRepo: "Repositorio privado",
		contactTitle: "¿Tienes un proyecto en mente?",
		contactText: "Me encantará conocer nuevas oportunidades y conversar contigo.",
		email: "Enviar un correo",
	},
	en: {
		profile: "Professional profile",
		experience: "Work experience",
		projects: "Featured projects",
		education: "Education and courses",
		about: "About me",
		contact: "Contact",
		available: "Full-stack developer",
		intro: "Hello, I'm",
		stats: ["Companies", "Projects", "Courses"],
		projectLink: "View project",
		privateRepo: "Private repository",
		contactTitle: "Have a project in mind?",
		contactText: "I'm always glad to hear about new opportunities and ideas.",
		email: "Send an email",
	},
};

const projectTechnologies = {
	FoodCheck: "Python · Django · PWA",
	Phonetic: "Python · Django · E-commerce",
	"Project REMORY": "Requirements engineering · UML",
	Decide: "Python · Django · Electronic voting",
	Dwarf: "Java · Spring · JSP",
	"Feria CBD": "Python · Django · MongoDB",
	"Gus Gus": "Unity · C#",
	"Let me in Piss": "Unity · C# · Game Jam",
	Static: "Godot · GDScript · Game Jam",
};

const getProjectMark = (title) =>
	title
		.split(/\s+/)
		.map((word) => word[0])
		.join("")
		.slice(0, 2);

const Homepage = () => {
	const { language } = useContext(LanguageContext);
	const [INFO, setINFO] = useState(translations[language]);
	const labels = copy[language] || copy.es;

	useEffect(() => {
		setINFO(translations[language]);
	}, [language]);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "home");
	const experience = INFO.articles.list;
	const projects = INFO.projects;
	const courses = INFO.courses;

	return (
		<>
			<Helmet>
				<title>{INFO.main.title}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>

			<div className="page-content portfolio-page">
				<NavBar active="home" />
				<div className="content-wrapper portfolio-layout">
					<aside className="portfolio-sidebar" aria-label={labels.profile}>
						<img
							className="portfolio-avatar"
							src="/assets/images/FotosMigueles/GraduacionImagen.jpg"
							alt={INFO.main.name}
						/>
						<h1>{INFO.main.name}</h1>
						<p className="portfolio-role">{labels.available}</p>
						<nav className="portfolio-side-links" aria-label={labels.profile}>
							<a href="#experiencia">↳ {labels.experience}</a>
							<a href="#proyectos">↳ {labels.projects}</a>
							<a href="#formacion">↳ {labels.education}</a>
						</nav>
						<a className="portfolio-side-contact" href={`mailto:${INFO.main.email}`}>
							{labels.contact} ↗
						</a>
					</aside>

					<main className="portfolio-main">
						<section className="portfolio-panel portfolio-hero" id="inicio">
							<div className="portfolio-kicker">{labels.profile}</div>
							<h2>
								{labels.intro} {INFO.main.name.split(" ")[0]}.{" "}
								{INFO.homepage.title}
							</h2>
							<p>{INFO.homepage.description}</p>
							<div className="portfolio-stats">
								<div>
									<strong>{experience.length}</strong>
									<span>{labels.stats[0]}</span>
								</div>
								<div>
									<strong>{projects.length}</strong>
									<span>{labels.stats[1]}</span>
								</div>
								<div>
									<strong>{courses.length}</strong>
									<span>{labels.stats[2]}</span>
								</div>
							</div>
						</section>

						<section className="portfolio-panel" id="sobre-mi">
							<div className="portfolio-kicker">{labels.profile}</div>
							<h2>{labels.about}</h2>
							<div className="portfolio-muted">
								{INFO.about.description.split("\n").map((paragraph, index) => (
									<p key={index}>{paragraph.trim()}</p>
								))}
							</div>
						</section>

						<section className="portfolio-panel" id="experiencia">
							<div className="portfolio-kicker">{labels.experience}</div>
							<h2>{labels.experience}</h2>
							<div className="portfolio-timeline">
								{experience.map((job) => (
									<article className="portfolio-event" key={job.title}>
										<time>{job.date}</time>
										<h3>{job.title}</h3>
										<p>{job.description}</p>
									</article>
								))}
							</div>
						</section>

						<section className="portfolio-panel" id="proyectos">
							<div className="portfolio-kicker">{labels.projects}</div>
							<h2>{labels.projects}</h2>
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
											{projectTechnologies[project.title] || ""}
										</div>
										{project.link && project.link !== "#" ? (
											<a href={project.link} target="_blank" rel="noreferrer">
												{project.linkText || labels.projectLink} ↗
											</a>
										) : (
											<span className="portfolio-private-repo">
												{labels.privateRepo}
											</span>
										)}
									</article>
								))}
							</div>
						</section>

						<section className="portfolio-panel" id="formacion">
							<div className="portfolio-kicker">{labels.education}</div>
							<h2>{labels.education}</h2>
							<div className="portfolio-cert-list">
								{INFO.studies.map((study) => (
									<div className="portfolio-cert" key={study.title}>
										<strong>{study.title}</strong>
										<span>
											{study.institution} · {study.timeframe}
										</span>
									</div>
								))}
								{INFO.other_studies.map((study) => (
									<div className="portfolio-cert" key={study.title}>
										<strong>{study.title}</strong>
										<span>
											{study.institution} · {study.timeframe}
										</span>
									</div>
								))}
								{courses.map((course) => (
									<div className="portfolio-cert" key={course.name}>
										<strong>{course.name}</strong>
										<span>
											<a href={course.diploma} target="_blank" rel="noreferrer">
												{language === "en" ? "View certificate" : "Ver certificado"} ↗
											</a>
										</span>
									</div>
								))}
							</div>
							<Link className="portfolio-all-courses" to="/about">
								{language === "en" ? "See all education" : "Ver toda la formación"} ↗
							</Link>
						</section>

						<section className="portfolio-panel portfolio-contact" id="contacto">
							<div className="portfolio-kicker">{labels.contact}</div>
							<h2>{labels.contactTitle}</h2>
							<p>{labels.contactText}</p>
							<a href={`mailto:${INFO.main.email}`}>{labels.email} ↗</a>
						</section>

						<footer className="portfolio-footer">
							© {new Date().getFullYear()} {INFO.main.name} · Portfolio
						</footer>
					</main>
				</div>
			</div>
		</>
	);
};

export default Homepage;
