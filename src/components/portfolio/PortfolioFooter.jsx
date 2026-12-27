import { useContext } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";

const PortfolioFooter = ({ name }) => {
	const { language } = useContext(LanguageContext);
	const copy = PORTFOLIO_COPY[language];

	return (
		<footer className="portfolio-footer">
			© {new Date().getFullYear()} {name} · {copy.footer}
		</footer>
	);
};

export default PortfolioFooter;
