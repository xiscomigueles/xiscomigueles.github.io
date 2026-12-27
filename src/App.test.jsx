import { render, screen } from "@testing-library/react";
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

		expect(screen.getByRole("navigation")).toBeInTheDocument();
	});
});
