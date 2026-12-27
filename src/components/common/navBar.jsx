import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";

import "./styles/navBar.css";
import LanguageSwitcher from "../../components/LanguageSwithcer";
import LanguageContext from "../../LanguageContext";
import translations from "../../data/translations";

const NavBar = ({ active }) => {
	const { language } = useContext(LanguageContext);
	const [menuOpen, setMenuOpen] = useState(false);
	const INFO = translations[language];
	const isHome = active === "home";
	const destinations = [
		{ key: "home", id: "inicio", path: "/" },
		{ key: "about", id: "sobre-mi", path: "/about" },
		{ key: "projects", id: "proyectos", path: "/projects" },
		{ key: "contact", id: "contacto", path: "/contact" },
	];

	return (
		<header className="nav-container">
			<div className="navbar">
				<Link className="navbar-brand" to="/" aria-label={INFO.main.name}>
					{INFO.main.name.split(" ").slice(0, 2).join(" ")}
					<span>.</span>
				</Link>
				<button
					className="navbar-menu-button"
					type="button"
					aria-label={
						language === "en"
							? menuOpen
								? "Close menu"
								: "Open menu"
							: menuOpen
								? "Cerrar menú"
								: "Abrir menú"
					}
					aria-expanded={menuOpen}
					aria-controls="primary-navigation"
					onClick={() => setMenuOpen((open) => !open)}
				>
					{menuOpen ? "×" : "☰"}
				</button>
				<nav
					className={`nav-background${menuOpen ? " open" : ""}`}
					id="primary-navigation"
					aria-label={language === "en" ? "Main navigation" : "Navegación principal"}
				>
					<ul className="nav-list">
						{destinations.map((destination) => {
							const path =
								isHome && destination.key !== "home"
									? `/#${destination.id}`
									: destination.path;
							return (
								<li
									className={`nav-item${active === destination.key ? " active" : ""}`}
									key={destination.key}
								>
									<Link to={path} onClick={() => setMenuOpen(false)}>
										{INFO.nav_bar[destination.key]}
									</Link>
								</li>
							);
						})}
						<li className="nav-item language-switcher-item">
							<LanguageSwitcher />
						</li>
					</ul>
				</nav>
			</div>
		</header>
	);
};

export default NavBar;
