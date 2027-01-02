import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";
import PortfolioDialog from "./PortfolioDialog";

const ExperienceDialog = ({ job, onClose, returnFocusRef }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<PortfolioDialog
			eyebrow={
				<div className="portfolio-dialog-company-row">
					{job.logo && <img className="portfolio-dialog-logo" src={job.logo} alt="" />}
					{job.companyLink ? (
						<a
							className="portfolio-dialog-company"
							href={job.companyLink}
							target="_blank"
							rel="noreferrer"
						>
							{copy.companyProfile} ↗
						</a>
					) : (
						copy.companyProfile
					)}
				</div>
			}
			title={job.title}
			titleId="experience-dialog-title"
			closeLabel={copy.close}
			onClose={onClose}
			returnFocusRef={returnFocusRef}
		>
			<div className="experience-dialog-content">
				<time>{job.date}</time>
				{job.body}
			</div>
			<div className="experience-keywords" aria-label={copy.technologies}>
				{job.keywords.map((keyword) => (
					<span key={keyword}>{keyword}</span>
				))}
			</div>
		</PortfolioDialog>
	);
};

export default ExperienceDialog;
