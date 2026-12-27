import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ReactGA from "react-ga4";

import Homepage from "./pages/homepage";

import { TRACKING_ID } from "./data/tracking";
import "./app.css";

import LanguageContext from "./LanguageContext";

function App() {
	useEffect(() => {
		if (TRACKING_ID !== "") {
			ReactGA.initialize(TRACKING_ID);
		}
	}, []);

	const [language, setLanguage] = useState(() => {
		const savedLanguage = window.localStorage.getItem("portfolio-language");
		return savedLanguage === "en" || savedLanguage === "es" ? savedLanguage : "es";
	});

	useEffect(() => {
		window.localStorage.setItem("portfolio-language", language);
		document.documentElement.lang = language;
	}, [language]);

	const languageContextValue = {
		language,
		setLanguage,
	};

	return (
		<LanguageContext.Provider value={languageContextValue}>
			<div className="App">
				<Routes>
					<Route path="/" element={<Homepage />} />
					<Route path="*" element={<Navigate to="/" replace />} />
				</Routes>
			</div>
		</LanguageContext.Provider>
	);
}

export default App;
