export function initFormDraft(
	form: HTMLFormElement,
	storageKey: string,
	expiryHours = 1,
) {
	const expiryMs = expiryHours * 60 * 60 * 1000;

	// 1. Load existing draft
	const saved = localStorage.getItem(storageKey);
	if (saved) {
		try {
			const { data, timestamp } = JSON.parse(saved);
			if (Date.now() - timestamp > expiryMs) {
				localStorage.removeItem(storageKey);
			} else {
				// Populate form fields
				Object.entries(data).forEach(([name, value]) => {
					const input = form.elements.namedItem(name) as HTMLInputElement;
					if (input) {
						if (input.type === "checkbox") input.checked = value as boolean;
						else input.value = value as string;
					}
				});
			}
		} catch (e) {
			console.error("Failed to parse form draft", e);
			localStorage.removeItem(storageKey);
		}
	}

	// 2. Save draft on input
	form.addEventListener("input", () => {
		const formData = new FormData(form);
		const data: Record<string, string | boolean> = {};

		// Convert FormData to a standard object
		formData.forEach((value, key) => {
			data[key] = value.toString();
		});

		// Handle checkboxes (they don't show up in FormData if unchecked)
		form.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
			const input = cb as HTMLInputElement;
			data[input.name] = input.checked;
		});

		localStorage.setItem(
			storageKey,
			JSON.stringify({ data, timestamp: Date.now() }),
		);
	});

	// 3. Return a cleanup function to clear draft on success
	return () => localStorage.removeItem(storageKey);
}
