import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const ContactSection = ({ info }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];
	const cvPath =
		language === "en"
			? "/assets/documents/cv/CV_FranciscoJMigueles_EN.pdf"
			: "/assets/documents/cv/CV_FranciscoJMigueles_ES.pdf";

	return (
		<section className="portfolio-panel portfolio-contact" id="contacto">
			<div className="portfolio-kicker">{copy.contact}</div>
			<h2>{copy.contactTitle}</h2>
			<p>{copy.contactText}</p>
			<div className="portfolio-contact-actions">
				<a className="portfolio-contact-primary" href={`mailto:${info.main.email}`}>
					{copy.email} ↗
				</a>
				<a href={cvPath} target="_blank" rel="noreferrer">
					{copy.cv} ↗
				</a>
				<a href={info.socials.linkedin} target="_blank" rel="noreferrer">
					LinkedIn ↗
				</a>
			</div>
		</section>
	);
};

export default ContactSection;
