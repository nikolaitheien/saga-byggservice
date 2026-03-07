import { collection, config, fields, singleton } from "@keystatic/core";

const isProd = process.env.NODE_ENV === "production";

// 1. Create a reusable schema (Notice: We deleted the language dropdown!)
const testimonialFields = {
	name: fields.slug({ name: { label: "Kundens navn" } }),
	location: fields.text({ label: "Sted (f.eks. Drøbak)" }),
	date: fields.text({ label: "Dato (f.eks. Okt 2023)" }),
	title: fields.text({ label: "Overskrift på omtalen" }),
	featured: fields.checkbox({ label: "Vis på forsiden?", defaultValue: true }),
	text: fields.text({ label: "Selve kundeomtalen", multiline: true }),
};

export default config({
	storage: isProd
		? { kind: "github", repo: "YOUR-REPO/LMAO" }
		: { kind: "local" },
	ui: { brand: { name: "Saga Byggservice" } },
	collections: {
		// 1. TJENESTER
		services: collection({
			label: "Tjenester",
			slugField: "title",
			path: "src/content/services/*/",
			format: { data: "json" }, // Bruker JSON her for enkelhetens skyld
			schema: {
				title: fields.slug({ name: { label: "Tjenestenavn" } }),
				language: fields.select({
					label: "Språk",
					options: [
						{ label: "Norsk", value: "no" },
						{ label: "English", value: "en" },
					],
					defaultValue: "no",
				}),
				description: fields.text({
					label: "Ingress / Kort beskrivelse",
					multiline: true,
				}),
				body: fields.document({
					label: "Hovedinnhold",
					formatting: true,
					dividers: true,
					links: true,
				}),
			},
		}),

		// 2. PROSJEKTER
		projects: collection({
			label: "Prosjekter (Portefølje)",
			slugField: "title",
			path: "src/content/projects/*/",
			format: { data: "json" },
			schema: {
				title: fields.slug({ name: { label: "Prosjektnavn" } }),
				language: fields.select({
					label: "Språk",
					options: [
						{ label: "Norsk", value: "no" },
						{ label: "English", value: "en" },
					],
					defaultValue: "no",
				}),
				category: fields.text({
					label: "Kategori (f.eks. Innvendig Renovering)",
				}),
				coverImage: fields.image({
					label: "Hovedbilde",
					directory: "src/assets/cms/projects",
					publicPath: "@/assets/cms/projects",
				}),
				description: fields.text({
					label: "Kort beskrivelse",
					multiline: true,
				}),
			},
		}),

		// 3. KUNDEOMTALER
		testimonials_no: collection({
			label: "Kundeomtaler (norsk)",
			slugField: "name",
			path: "src/content/testimonials/no/*/",
			format: { data: "json" },
			schema: testimonialFields,
		}),
		testimonials_en: collection({
			label: "Kundeomtaler (engelsk)",
			slugField: "name",
			path: "src/content/testimonials/en/*/",
			format: { data: "json" },
			schema: testimonialFields,
		}),
	},

	singletons: {
		settings: singleton({
			label: "Firma-innstillinger",
			path: "src/content/settings/company",
			format: { data: "json" },
			schema: {
				waitTime: fields.select({
					label: "Ventetid (Norsk status)",
					options: [
						{ label: "Ledig nå", value: "available" },
						{ label: "1-2 uker", value: "short" },
						{ label: "Ca. 1 måned", value: "medium" },
						{ label: "Over 2 måneder", value: "long" },
					],
					defaultValue: "available",
				}),
				waitTimeEn: fields.select({
					label: "Ventetid (Engelsk status)",
					options: [
						{ label: "Available now", value: "available" },
						{ label: "1-2 weeks", value: "short" },
						{ label: "Approx. 1 month", value: "medium" },
						{ label: "Over 2 months", value: "long" },
					],
					defaultValue: "available",
				}),
				teamMembers: fields.array(
					fields.object({
						name: fields.text({ label: "Navn" }),
						roleNo: fields.text({ label: "Rolle (Norsk)" }),
						roleEn: fields.text({ label: "Rolle (Engelsk)" }),
						phone: fields.text({ label: "Telefon" }),
						email: fields.text({ label: "E-post" }),
						// photo?
					}),
					{
						label: "Team-medlemmer",
						itemLabel: (props) => props.fields.name.value,
					},
				),
			},
		}),
	},
});
