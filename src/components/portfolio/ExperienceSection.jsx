import { useCallback, useContext, useRef, useState } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";
import ExperienceDialog from "./ExperienceDialog";

const ExperienceSection = ({ experiences }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];
	const [selectedExperience, setSelectedExperience] = useState(null);
	const returnFocusRef = useRef(null);
	const closeDialog = useCallback(() => setSelectedExperience(null), []);

	return (
		<>
			<section className="portfolio-panel" id="experiencia">
				<div className="portfolio-kicker">{copy.experienceEyebrow}</div>
				<h2>{copy.experience}</h2>
				<p className="portfolio-section-intro">{copy.experienceIntro}</p>
				<div className="portfolio-timeline">
					{experiences.map((job) => (
						<article className="portfolio-event" key={job.title}>
							<time>{job.date}</time>
							<h3>{job.title}</h3>
							<p>{job.description}</p>
							<button
								className="portfolio-text-button"
								type="button"
								onClick={(event) => {
									returnFocusRef.current = event.currentTarget;
									setSelectedExperience(job);
								}}
							>
								{copy.viewDetails} <span aria-hidden="true">↗</span>
							</button>
						</article>
					))}
				</div>
			</section>
			{selectedExperience && (
				<ExperienceDialog
					job={selectedExperience}
					onClose={closeDialog}
					returnFocusRef={returnFocusRef}
				/>
			)}
		</>
	);
};

export default ExperienceSection;
