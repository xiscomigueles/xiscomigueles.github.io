import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const ExperienceDialog = ({ job, onClose, returnFocusRef }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];
	const closeButtonRef = useRef(null);
	const dialogRef = useRef(null);

	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		const previousFocus = document.activeElement;
		document.body.style.overflow = "hidden";
		closeButtonRef.current?.focus();

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				onClose();
				return;
			}

			if (event.key === "Tab") {
				const focusable = dialogRef.current?.querySelectorAll(
					'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
				);
				if (!focusable?.length) return;

				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (event.shiftKey && document.activeElement === first) {
					event.preventDefault();
					last.focus();
				} else if (!event.shiftKey && document.activeElement === last) {
					event.preventDefault();
					first.focus();
				}
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", handleKeyDown);
			(returnFocusRef.current || previousFocus)?.focus?.();
		};
	}, [onClose, returnFocusRef]);

	return createPortal(
		<div
			className="experience-dialog-backdrop"
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<section
				className="experience-dialog"
				role="dialog"
				aria-modal="true"
				aria-labelledby="experience-dialog-title"
				ref={dialogRef}
			>
				<div className="experience-dialog-header">
					<div>
						<div className="portfolio-kicker">{copy.experienceEyebrow}</div>
						<h2 id="experience-dialog-title">{job.title}</h2>
						<time>{job.date}</time>
					</div>
					<button
						className="experience-dialog-close"
						ref={closeButtonRef}
						type="button"
						onClick={onClose}
						aria-label={copy.close}
					>
						×
					</button>
				</div>
				<div className="experience-dialog-content">{job.body}</div>
				<div className="experience-keywords" aria-label={copy.technologies}>
					{job.keywords.map((keyword) => (
						<span key={keyword}>{keyword}</span>
					))}
				</div>
				{job.companyLink && (
					<a
						className="experience-company-link"
						href={job.companyLink}
						target="_blank"
						rel="noreferrer"
					>
						{language === "en" ? "Company profile" : "Perfil de la empresa"} ↗
					</a>
				)}
			</section>
		</div>,
		document.body,
	);
};

export default ExperienceDialog;
