import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const PortfolioHero = ({ info }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<section className="portfolio-panel portfolio-hero" id="inicio">
			<div className="portfolio-kicker">{copy.profile}</div>
			<h2>
				{copy.intro} {info.main.name.split(" ")[0]}.
				<span>{info.homepage.title}</span>
			</h2>
			{info.homepage.description.split(/\n\n+/).map((paragraph) => (
				<p key={paragraph}>{paragraph}</p>
			))}
			<div className="portfolio-stats">
				{[
					{ value: 4, label: copy.stats[0] },
					{ value: info.projects.length, label: copy.stats[1] },
					{
						value:
							info.studies.length + info.other_studies.length + info.courses.length,
						label: copy.stats[2],
					},
				].map(({ value, label }) => (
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
