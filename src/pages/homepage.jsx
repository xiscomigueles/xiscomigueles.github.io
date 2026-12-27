import { useContext, useEffect } from "react";

import LanguageContext from "../LanguageContext";
import translations from "../data/translations";
import PortfolioNavigation from "../components/portfolio/PortfolioNavigation";
import ProfileSidebar from "../components/portfolio/ProfileSidebar";
import PortfolioHero from "../components/portfolio/PortfolioHero";
import AboutSection from "../components/portfolio/AboutSection";
import ExperienceSection from "../components/portfolio/ExperienceSection";
import ProjectsSection from "../components/portfolio/ProjectsSection";
import EducationSection from "../components/portfolio/EducationSection";
import ContactSection from "../components/portfolio/ContactSection";
import PortfolioFooter from "../components/portfolio/PortfolioFooter";

import "./styles/homepage.css";

const Homepage = () => {
	const { language } = useContext(LanguageContext);
	const info = translations[language];
	const experience = info.articles.list;

	useEffect(() => {
		document.title = info.main.title;
		document.documentElement.lang = language;
		const description = document.querySelector('meta[name="description"]');
		if (description) description.content = info.homepage.description;
	}, [info, language]);

	return (
		<>
			<div className="page-content portfolio-page">
				<PortfolioNavigation />
				<div className="content-wrapper portfolio-layout">
					<ProfileSidebar info={info} />
					<main className="portfolio-main">
						<PortfolioHero info={info} experienceCount={experience.length} />
						<AboutSection info={info} />
						<ExperienceSection experiences={experience} />
						<ProjectsSection projects={info.projects} />
						<EducationSection info={info} />
						<ContactSection info={info} />
						<PortfolioFooter name={info.main.name} />
					</main>
				</div>
			</div>
		</>
	);
};

export default Homepage;
