import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const PortfolioHero = ({ info, experienceCount }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<section className="portfolio-panel portfolio-hero" id="inicio">
			<div className="portfolio-kicker">{copy.profile}</div>
			<h2>
				{copy.intro} {info.main.name.split(" ")[0]}.
				<span>{info.homepage.title}</span>
			</h2>
			<p>{info.homepage.description}</p>
			<div className="portfolio-stats">
				{[
					[experienceCount, copy.stats[0]],
					[info.projects.length, copy.stats[1]],
					[info.courses.length, copy.stats[2]],
				].map(([value, label]) => (
					<div key={label}>
						<strong>{value}</strong>
						<span>{label}</span>
					</div>
				))}
			</div>
		</section>
	);
};

export default PortfolioHero;
