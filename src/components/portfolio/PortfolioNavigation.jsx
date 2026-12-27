import { useContext, useState } from "react";
import LanguageContext from "../../LanguageContext";
import PORTFOLIO_COPY from "../../data/portfolioCopy";
import translations from "../../data/translations";

const PortfolioNavigation = () => {
	const { language, setLanguage } = useContext(LanguageContext);
	const [menuOpen, setMenuOpen] = useState(false);
	const copy = PORTFOLIO_COPY[language];
	const info = translations[language];
	const links = [
		["inicio", copy.home],
		["sobre-mi", copy.about],
		["experiencia", copy.experience],
		["proyectos", copy.projects],
		["formacion", copy.education],
		["contacto", copy.contact],
	];

	return (
		<header className="portfolio-header">
			<div className="portfolio-header-inner">
				<a
					className="portfolio-brand"
					href="#inicio"
					aria-label={info.main.name}
					onClick={() => setMenuOpen(false)}
				>
					<img src={info.main.logo} alt="" />
					<span className="portfolio-brand-name">
						Francisco Migueles<span>.</span>
					</span>
				</a>
				<button
					className="portfolio-menu-button"
					type="button"
					aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
					aria-expanded={menuOpen}
					aria-controls="portfolio-navigation"
					onClick={() => setMenuOpen((open) => !open)}
				>
					<span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
				</button>
				<nav
					className={`portfolio-navigation${menuOpen ? " is-open" : ""}`}
					id="portfolio-navigation"
					aria-label={copy.navigation}
				>
					{links.map(([id, label]) => (
						<a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>
							{label}
						</a>
					))}
					<label className="portfolio-language">
						<span className="visually-hidden">{copy.language}</span>
						<select
							aria-label={copy.language}
							value={language}
							onChange={(event) => {
								setLanguage(event.target.value);
								setMenuOpen(false);
							}}
						>
							<option value="es">Español</option>
							<option value="en">English</option>
						</select>
					</label>
				</nav>
			</div>
		</header>
	);
};

export default PortfolioNavigation;
