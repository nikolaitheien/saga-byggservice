import { z } from "astro:schema";

export const contactSchema = z.object({
	name: z.string().min(2, "Navn må være minst 2 tegn."),
	phone: z.string().min(8, "Telefonnummeret må være minst 8 siffer."),
	email: z.string().email("Vennligst oppgi en gyldig e-postadresse."),
	message: z.string().min(10, "Beskrivelsen må være minst 10 tegn."),
	consent: z.boolean().refine((val) => val === true, {
		message: "Du må samtykke til at vi kan kontakte deg.",
	}),
});

export type ContactFormData = z.infer<typeof contactSchema>;
