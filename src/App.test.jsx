import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App.jsx";

describe("App", () => {
	it("renders the navigation on the home page", () => {
		render(
			<MemoryRouter>
				<App />
			</MemoryRouter>,
		);

		expect(
			screen.getByRole("navigation", { name: /main navigation|navegación principal/i }),
		).toBeInTheDocument();
	});

	it("shows the portfolio timeline, featured projects, and education", () => {
		render(
			<MemoryRouter>
				<App />
			</MemoryRouter>,
		);

		expect(
			screen.getByRole("heading", { name: /work experience|experiencia laboral/i }),
		).toBeInTheDocument();
		expect(screen.getByRole("heading", { name: "FoodCheck" })).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: /education and courses|formación y cursos/i }),
		).toBeInTheDocument();
	});

	it("opens the mobile navigation accessibly", () => {
		render(
			<MemoryRouter>
				<App />
			</MemoryRouter>,
		);

		const menuButton = screen.getByRole("button", { name: /open menu|abrir menú/i });
		fireEvent.click(menuButton);

		expect(menuButton).toHaveAttribute("aria-expanded", "true");
		expect(
			screen.getByRole("navigation", { name: /main navigation|navegación principal/i }),
		).toHaveClass("open");
	});
});
