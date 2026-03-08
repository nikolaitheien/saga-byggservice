import { collection, config, fields, singleton } from "@keystatic/core";

// Services
const serviceFieldsNo = {
	title: fields.slug({
		name: {
			label: "Tjenestenavn",
			description: "Vises som hovedoverskrift på siden.",
			validation: { isRequired: true },
		},
	}),
	description: fields.text({
		label: "Ingress / Kort beskrivelse",
		description: "Dette er underteksten som kommer på forsiden",
		validation: { isRequired: true },
		multiline: true,
	}),
	body: fields.markdoc({
		label: "Hovedinnhold",
		description: "Dette er artikkelen som ender opp på tjeneste-siden.",
		extension: "mdoc",
	}),
	coverImage: fields.image({
		label: "Hovedbilde",
		directory: "src/assets/cms/services",
		validation: { isRequired: true },
		description:
			'Dette blir bildet som havner på forsiden, i tillegg til det første "Hero"-bildet på tjenestesiden.',
		publicPath: "@/assets/cms/services",
	}),
	gallery: fields.array(
		fields.image({
			label: "Bilde",
			directory: "src/assets/cms/services/gallery",
			publicPath: "@/assets/cms/services/gallery",
		}),
		{
			label: "Ekstra bilder (Galleri)",
			itemLabel: (props) => (props.value ? "Bilde" : "Tomt"),
		},
	),
};

const serviceFieldsEn = {
	translationOf: fields.relationship({
		label: "Hvilken tjeneste oversetter denne?",
		collection: "services_no",
		validation: { isRequired: true },
		description:
			'Knytt denne opp til en tjeneste som allerede er definert som en tjeneste i "Tjenester (NO)".',
	}),
	title: fields.slug({
		name: {
			label: "Tjenestenavn på engelsk",
			description: "Vises som hovedoverskrift på siden.",
			validation: { isRequired: true },
		},
	}),
	description: fields.text({
		label: "Ingress / Kort beskrivelse på engelsk",
		description: "Dette er underteksten som kommer på forsiden",
		validation: { isRequired: true },
		multiline: true,
	}),
	body: fields.markdoc({
		label: "Hovedinnhold på engelsk",
		description: "Dette er artikkelen som ender opp på tjeneste-siden.",
		extension: "mdoc",
	}),
};

// Projects
const projectFieldsNo = {
	title: fields.slug({
		name: {
			label: "Prosjektnavn",
			description: "Vises som hovedoverskrift.",
		},
	}),
	category: fields.text({
		label: "Kategori",
		description:
			"Merkelapp over tittelen (f.eks. 'Tilbygg' eller 'Renovering').",
	}),
	featured: fields.checkbox({
		label: "Fremhevet på forsiden?",
		description: "Vis i bildekarusellen på forsiden (anbefaler maks 5).",
		defaultValue: false,
	}),
	coverImage: fields.image({
		label: "Hovedbilde",
		description: "Det store bildet på prosjektkortet.",
		directory: "src/assets/cms/projects",
		publicPath: "@/assets/cms/projects",
		validation: { isRequired: true },
	}),
	gallery: fields.array(
		fields.image({
			label: "Bilde",
			directory: "src/assets/cms/projects",
			publicPath: "@/assets/cms/projects",
		}),
		{
			label: "Prosjektgalleri",
			description: "Ekstra bilder (før/etter, detaljer).",
			itemLabel: (props) => props.value?.filename || "Tomt bilde",
		},
	),
	description: fields.text({
		label: "Beskrivelse",
		description: "Kort tekst om jobben som ble gjort.",
		multiline: true,
	}),
	ctaText: fields.text({
		label: "Knapp-tekst",
		description: "Tekst på handlingsknappen (f.eks. 'Se flere bad').",
	}),
	relatedService: fields.relationship({
		label: "Tilknyttet tjeneste",
		description: "Hvilken tjenesteside knappen skal sende kunden til.",
		collection: "services_no",
	}),
};

const projectFieldsEn = {
	translationOf: fields.relationship({
		label: "Originalt (Norsk) prosjekt",
		description:
			"Koble til det norske prosjektet for å hente bildene automatisk.",
		collection: "projects_no",
		validation: { isRequired: true },
	}),
	title: fields.slug({
		name: {
			label: "Prosjektnavn (EN)",
			description: "Vises som hovedoverskrift (på engelsk).",
		},
	}),
	category: fields.text({
		label: "Kategori (EN)",
		description:
			"Merkelapp over tittelen (f.eks. 'Renovation' eller 'Extension').",
	}),
	description: fields.text({
		label: "Beskrivelse (EN)",
		description: "Kort tekst om jobben som ble gjort (oversatt til engelsk).",
		multiline: true,
	}),
	ctaText: fields.text({
		label: "Knapp-tekst (EN)",
		description: "Tekst på handlingsknappen (f.eks. 'See more bathrooms').",
	}),
	relatedService: fields.relationship({
		label: "Tilknyttet tjeneste (EN)",
		description: "Hvilken ENGELSK tjenesteside knappen skal sende kunden til.",
		collection: "services_en",
	}),
};

// Testimonials
const testimonialFieldsNo = {
	name: fields.slug({
		name: {
			label: "Kundens navn",
			description:
				"Fornavnet til kunden (f.eks. 'Trond' eller 'Lillian'). Dette blir også filnavnet.",
		},
	}),
	location: fields.text({
		label: "Sted",
		description:
			"Hvor kunden bor eller hvor jobben ble gjort (f.eks. 'Drøbak').",
		validation: { isRequired: true },
	}),
	date: fields.text({
		label: "Dato",
		description: "Når jobben ble gjort (f.eks. 'Okt 2023').",
		validation: { isRequired: true },
	}),
	title: fields.text({
		label: "Overskrift på omtalen",
		description:
			"En kort, selgende oppsummering (f.eks. 'Overgikk forventningene').",
		validation: { isRequired: true },
	}),
	stars: fields.integer({
		label: "Antall stjerner",
		description: "Hvor mange stjerner ga kunden? (1 til 5).",
		defaultValue: 5,
		validation: {
			min: 1,
			max: 5,
			isRequired: true,
		},
	}),
	featured: fields.checkbox({
		label: "Fremhevet på forsiden?",
		description:
			"Huk av her hvis denne omtalen er ekstra god og skal vises i karusellen på forsiden.",
		defaultValue: false,
	}),
	text: fields.text({
		label: "Selve kundeomtalen",
		description:
			"Den fulle tilbakemeldingen fra kunden. Sørg for at den ser ryddig ut.",
		multiline: true,
		validation: { isRequired: true },
	}),
};

const testimonialFieldsEn = {
	translationOf: fields.relationship({
		label: "Original (Norsk) omtale",
		description:
			"Koble denne til den norske omtalen. Da vil denne engelske versjonen automatisk arve om omtalen skal fremheves på forsiden eller ikke.",
		collection: "testimonials_no",
		validation: { isRequired: true },
	}),
	name: fields.slug({
		name: {
			label: "Kundens navn",
			description:
				"Skriv inn nøyaktig samme navn som på den norske (brukes for å lage filen).",
		},
	}),
	location: fields.text({
		label: "Sted (EN)",
		description: "Stedet oversatt (f.eks. 'Norway' eller behold 'Drøbak').",
		validation: { isRequired: true },
	}),
	date: fields.text({
		label: "Dato (EN)",
		description: "Datoen oversatt (f.eks. 'Oct 2023').",
		validation: { isRequired: true },
	}),
	title: fields.text({
		label: "Overskrift på omtalen (EN)",
		description: "Overskriften oversatt til engelsk.",
		validation: { isRequired: true },
	}),
	text: fields.text({
		label: "Selve kundeomtalen (EN)",
		description: "Den fulle tilbakemeldingen oversatt til engelsk.",
		multiline: true,
		validation: { isRequired: true },
	}),
};

export default config({
	storage:
		process.env.NODE_ENV === "production"
			? { kind: "github", repo: "DITT-REPO/HER" }
			: { kind: "local" },
	ui: { brand: { name: "Saga Byggservice" } },

	collections: {
		// 1. Services
		services_no: collection({
			label: "Tjenester (NO)",
			slugField: "title",
			path: "src/content/services/no/*/",
			format: { contentField: "body" },
			schema: serviceFieldsNo,
		}),
		services_en: collection({
			label: "Tjenester (EN)",
			slugField: "title",
			path: "src/content/services/en/*/",
			format: { contentField: "body" },
			schema: serviceFieldsEn,
		}),

		// 2. Projects
		projects_no: collection({
			label: "Prosjekter (NO)",
			slugField: "title",
			path: "src/content/projects/no/*/",
			format: { data: "json" },
			schema: projectFieldsNo,
		}),
		projects_en: collection({
			label: "Prosjekter (EN)",
			slugField: "title",
			path: "src/content/projects/en/*/",
			format: { data: "json" },
			schema: projectFieldsEn,
		}),

		// 3. KUNDEOMTALER
		testimonials_no: collection({
			label: "Kundeomtaler (NO)",
			slugField: "name",
			path: "src/content/testimonials/no/*/",
			format: { data: "json" },
			schema: testimonialFieldsNo,
		}),
		testimonials_en: collection({
			label: "Kundeomtaler (EN)",
			slugField: "name",
			path: "src/content/testimonials/en/*/",
			format: { data: "json" },
			schema: testimonialFieldsEn,
		}),
	},
});
