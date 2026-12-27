import { afterEach, describe, expect, it, vi } from "vitest";
import { restoreOriginalPath } from "./restoreOriginalPath.js";

describe("restoreOriginalPath", () => {
	afterEach(() => {
		sessionStorage.clear();
		vi.restoreAllMocks();
	});

	it("restores the requested path, query, and fragment", () => {
		const replaceState = vi.spyOn(window.history, "replaceState");
		sessionStorage.setItem(
			"github-pages-redirect",
			`${window.location.origin}/projects?from=reload#top`,
		);

		restoreOriginalPath();

		expect(replaceState).toHaveBeenCalledWith(
			null,
			"",
			"/projects?from=reload#top",
		);
		expect(sessionStorage.getItem("github-pages-redirect")).toBeNull();
	});

	it("does not restore a URL from a different origin", () => {
		const replaceState = vi.spyOn(window.history, "replaceState");
		sessionStorage.setItem(
			"github-pages-redirect",
			"https://example.com/projects",
		);

		restoreOriginalPath();

		expect(replaceState).not.toHaveBeenCalled();
		expect(sessionStorage.getItem("github-pages-redirect")).toBeNull();
	});
});
