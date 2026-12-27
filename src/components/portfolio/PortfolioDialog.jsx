import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const PortfolioDialog = ({
	eyebrow,
	title,
	titleId,
	closeLabel,
	onClose,
	returnFocusRef,
	className = "",
	children,
}) => {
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

			if (event.key !== "Tab") return;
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
			className="portfolio-dialog-backdrop"
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) onClose();
			}}
		>
			<section
				className={`portfolio-dialog ${className}`.trim()}
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
				ref={dialogRef}
			>
				<header className="portfolio-dialog-header">
					<div>
						<div className="portfolio-kicker">{eyebrow}</div>
						<h2 id={titleId}>{title}</h2>
					</div>
					<button
						className="portfolio-dialog-close"
						ref={closeButtonRef}
						type="button"
						onClick={onClose}
						aria-label={closeLabel}
					>
						×
					</button>
				</header>
				{children}
			</section>
		</div>,
		document.body,
	);
};

export default PortfolioDialog;
