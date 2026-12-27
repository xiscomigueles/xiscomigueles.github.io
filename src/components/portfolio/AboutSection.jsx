import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const AboutSection = ({ info }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<section className="portfolio-panel" id="sobre-mi">
			<div className="portfolio-kicker">{copy.profile}</div>
			<h2>{copy.about}</h2>
			<div className="portfolio-section-intro">
				{info.about.description.split("\n").map((paragraph, index) => (
					<p key={index}>{paragraph.trim()}</p>
				))}
			</div>
		</section>
	);
};

export default AboutSection;
