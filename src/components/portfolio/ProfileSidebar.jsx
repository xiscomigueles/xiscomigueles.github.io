import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const ProfileSidebar = ({ info }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<aside className="portfolio-sidebar">
			<div className="portfolio-avatar-frame">
				<img
					className="portfolio-avatar"
					src="/assets/images/FotosMigueles/GraduacionImagen.jpg"
					alt={language === "en" ? "Graduation portrait" : "Foto de graduación"}
				/>
			</div>
			<h1>{info.main.name}</h1>
			<p className="portfolio-role">{copy.role}</p>
			<p className="portfolio-status">
				<span aria-hidden="true" />
				{copy.employmentStatus}
			</p>
			<div className="portfolio-sidebar-links">
				<a href={info.socials.github} target="_blank" rel="noreferrer">
					{copy.github} ↗
				</a>
				<a href={info.socials.github_uni} target="_blank" rel="noreferrer">
					{copy.universityGithub} ↗
				</a>
				<a href={info.socials.linkedin} target="_blank" rel="noreferrer">
					{copy.linkedin} ↗
				</a>
			</div>
			<a className="portfolio-side-contact" href={`mailto:${info.main.email}`}>
				{copy.email} ↗
			</a>
		</aside>
	);
};

export default ProfileSidebar;
