import { useCallback, useContext, useRef, useState } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";
import PortfolioDialog from "./PortfolioDialog";

const EducationSection = ({ info }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];
	const studies = [...info.studies, ...info.other_studies];
	const [selectedCertificate, setSelectedCertificate] = useState(null);
	const returnFocusRef = useRef(null);
	const closeDialog = useCallback(() => setSelectedCertificate(null), []);

	return (
		<section className="portfolio-panel" id="formacion">
			<div className="portfolio-kicker">{copy.educationEyebrow}</div>
			<h2>{copy.education}</h2>
			<p className="portfolio-section-intro">{copy.educationIntro}</p>
			<div className="portfolio-education-group">
				<h3>{copy.educationGroup}</h3>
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
				<div className="portfolio-cert-list portfolio-course-grid">
					{info.courses.map((course) => (
						<div className="portfolio-cert" key={course.name}>
							<strong>{course.name}</strong>
							<button
								className="portfolio-certificate-button"
								type="button"
								onClick={(event) => {
									returnFocusRef.current = event.currentTarget;
									setSelectedCertificate(course);
								}}
							>
								{copy.viewCertificate} ↗
							</button>
						</div>
					))}
				</div>
			</div>
			{selectedCertificate && (
				<PortfolioDialog
					className="certificate-dialog"
					eyebrow={copy.educationEyebrow}
					title={`${copy.certificateFor}${selectedCertificate.name}`}
					titleId="certificate-dialog-title"
					closeLabel={copy.close}
					onClose={closeDialog}
					returnFocusRef={returnFocusRef}
				>
					<div className="certificate-preview">
						<img
							src={selectedCertificate.diploma}
							alt={`${copy.certificateFor}${selectedCertificate.name}`}
						/>
					</div>
				</PortfolioDialog>
			)}
		</section>
	);
};

export default EducationSection;
