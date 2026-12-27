import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const EducationSection = ({ info }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];
	const studies = [...info.studies, ...info.other_studies];

	return (
		<section className="portfolio-panel" id="formacion">
			<div className="portfolio-kicker">{copy.educationEyebrow}</div>
			<h2>{copy.education}</h2>
			<p className="portfolio-section-intro">{copy.educationIntro}</p>
			<div className="portfolio-education-group">
				<h3>{language === "en" ? "Education" : "Estudios"}</h3>
				<div className="portfolio-cert-list">
					{studies.map((study) => (
						<div className="portfolio-cert" key={study.title}>
							<strong>{study.title}</strong>
							<span>
								{study.institution} · {study.timeframe}
							</span>
						</div>
					))}
				</div>
			</div>
			<div className="portfolio-education-group">
				<h3>{info.courses_header.title}</h3>
				<div className="portfolio-cert-list">
					{info.courses.map((course) => (
						<div className="portfolio-cert" key={course.name}>
							<strong>{course.name}</strong>
							<span>
								<a href={course.diploma} target="_blank" rel="noreferrer">
									{copy.viewCertificate} ↗
								</a>
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default EducationSection;
