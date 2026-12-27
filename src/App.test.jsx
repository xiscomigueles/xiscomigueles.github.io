import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App.jsx";

const renderApp = (initialEntry = "/") =>
	render(
		<MemoryRouter initialEntries={[initialEntry]}>
			<App />
		</MemoryRouter>,
	);

describe("Portfolio", () => {
	beforeEach(() => {
		window.localStorage.clear();
	});

	it("renders the Spanish single-page navigation and all main sections", () => {
		renderApp();

		expect(screen.getByRole("navigation", { name: "Navegación principal" })).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Experiencia" })).toHaveAttribute(
			"href",
			"#experiencia",
		);
		expect(screen.getByRole("heading", { name: "Sobre mí" })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "Proyectos" })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "Formación" })).toBeInTheDocument();
	});

	it("opens the complete experience details in an accessible dialog and closes with Escape", () => {
		renderApp();
		const detailsButton = screen.getAllByRole("button", {
			name: "Ver experiencia completa",
		})[0];

		fireEvent.click(detailsButton);

		const dialog = screen.getByRole("dialog", { name: /Desarrollador Full-Stack/ });
		expect(dialog).toHaveTextContent("Proyecto Vacunas (SAS)");
		expect(dialog).toHaveTextContent("Proyecto Mapfre");
		expect(dialog).toHaveTextContent("Chain of Responsibility");

		fireEvent.keyDown(document, { key: "Escape" });
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		expect(detailsButton).toHaveFocus();
	});

	it("switches all visible portfolio content to English and remembers the choice", () => {
		renderApp();

		fireEvent.change(screen.getByRole("combobox", { name: "Idioma" }), {
			target: { value: "en" },
		});

		expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "About" })).toBeInTheDocument();
		expect(window.localStorage.getItem("portfolio-language")).toBe("en");
	});

	it("opens and closes the mobile navigation accessibly", () => {
		renderApp();
		const menuButton = screen.getByRole("button", { name: "Abrir menú" });

		fireEvent.click(menuButton);
		expect(menuButton).toHaveAttribute("aria-expanded", "true");

		fireEvent.click(screen.getByRole("link", { name: "Proyectos" }));
		expect(menuButton).toHaveAttribute("aria-expanded", "false");
	});

	it("redirects legacy page routes to the new portfolio instead of mixing old layouts", () => {
		renderApp("/about");

		expect(screen.getByRole("heading", { name: "Proyectos" })).toBeInTheDocument();
		expect(screen.queryByRole("heading", { name: /Mis Proyectos Destacados/ })).not.toBeInTheDocument();
	});
});
