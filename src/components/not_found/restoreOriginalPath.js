export function restoreOriginalPath() {
	const redirect = sessionStorage.getItem("github-pages-redirect");
	if (!redirect) {
		return;
	}

	sessionStorage.removeItem("github-pages-redirect");
	const url = new URL(redirect);
	if (url.origin === window.location.origin) {
		window.history.replaceState(
			null,
			"",
			url.pathname + url.search + url.hash,
		);
	}
}
