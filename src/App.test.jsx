import { fireEvent, render, screen, within } from "@testing-library/react";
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

		expect(screen.getByText("Trabajando")).toBeInTheDocument();
		expect(screen.getByRole("complementary").querySelector("img")).toHaveAttribute(
			"src",
			"/assets/images/FotosMigueles/GraduacionImagen.jpg",
		);
		expect(screen.getByRole("navigation", { name: "Navegación principal" })).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Experiencia" })).toHaveAttribute(
			"href",
			"#experiencia",
		);
		expect(screen.getByRole("heading", { name: "Sobre mí" })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "Proyectos" })).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "Formación" })).toBeInTheDocument();
	});

	it("shows the updated Spanish profile headline and copy as two paragraphs", () => {
		renderApp();

		expect(
			screen.getByText("Ingeniero de Software | Java & Full-Stack Developer"),
		).toBeInTheDocument();
		expect(
			screen.getByText(/integración de IA agéntica mediante skills y automatizaciones/),
		).toBeInTheDocument();
		expect(document.querySelectorAll(".portfolio-hero > p")).toHaveLength(2);
		expect(
			screen.getByText(/proyectos personales, colaboraciones de código abierto en GitHub/),
		).toBeInTheDocument();
		expect(document.querySelectorAll("#sobre-mi .portfolio-section-intro > p")).toHaveLength(3);
	});

	it("shows six featured projects and opens all projects in an accessible dialog", () => {
		renderApp();

		const projectsSection = document.querySelector("#proyectos");
		expect(within(projectsSection).getAllByRole("article")).toHaveLength(6);
		expect(within(projectsSection).queryByRole("heading", { name: "Gus Gus" })).not.toBeInTheDocument();

		const viewAllButton = screen.getByRole("button", { name: "Ver todos los proyectos" });
		fireEvent.click(viewAllButton);

		const dialog = screen.getByRole("dialog", { name: "Todos los proyectos" });
		expect(within(dialog).getAllByRole("article")).toHaveLength(9);
		expect(within(dialog).getByRole("heading", { name: "Gus Gus" })).toBeInTheDocument();
		fireEvent.keyDown(document, { key: "Escape" });
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		expect(viewAllButton).toHaveFocus();
	});

	it("removes Oracle from education and keeps employer logos visible", () => {
		renderApp();

		expect(screen.queryByText("Oracle Certified Professional: Java SE 21")).not.toBeInTheDocument();
		const qualifications = screen.getByText("Formaciones").parentElement;
		expect(within(qualifications).getByText("10")).toBeInTheDocument();
		const experienceButtons = screen.getAllByRole("button", {
			name: "Ver experiencia completa",
		});
		fireEvent.click(experienceButtons[2]);
		const nttDialog = screen.getByRole("dialog", { name: /Programador de Prácticas/ });
		expect(within(nttDialog).getByRole("link", { name: "Perfil de la empresa ↗" }))
			.toHaveAttribute("href", "https://www.linkedin.com/company/nttdata/");
		expect(nttDialog.querySelector(".portfolio-dialog-logo")).toHaveAttribute(
			"src",
			"/assets/logos/nttdata.png",
		);
	});

	it("previews course certificates inside an accessible dialog", () => {
		renderApp();
		fireEvent.click(
			screen.getAllByRole("button", { name: "Ver certificado ↗" })[0],
		);

		expect(
			screen.getByRole("dialog", { name: /Certificado: Patrones de diseño SOLID/ }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("img", { name: "Certificado: Patrones de diseño SOLID" }),
		).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("opens the complete experience details in an accessible dialog and closes with Escape", () => {
		renderApp();
		const detailsButton = screen.getAllByRole("button", {
			name: "Ver experiencia completa",
		})[1];

		fireEvent.click(detailsButton);

		const dialog = screen.getByRole("dialog", { name: /Desarrollador Full-Stack/ });
		expect(dialog).toHaveTextContent("Proyecto Vacunas (SAS)");
		expect(dialog).toHaveTextContent("Proyecto Mapfre");
		expect(dialog).toHaveTextContent("Chain of Responsibility");

		const closeButton = within(dialog).getByRole("button", { name: "Cerrar" });
		const companyLink = within(dialog).getByRole("link", {
			name: "Perfil de la empresa ↗",
		});
		expect(dialog.querySelector(".portfolio-dialog-logo")).toHaveAttribute(
			"src",
			"/assets/logos/grupoSolutia.png",
		);
		expect(closeButton).toHaveFocus();
		fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
		expect(companyLink).toHaveFocus();
		fireEvent.keyDown(document, { key: "Tab" });
		expect(closeButton).toHaveFocus();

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
