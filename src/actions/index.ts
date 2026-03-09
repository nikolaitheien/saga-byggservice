import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { Resend } from "resend";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const server = {
	sendContactEmail: defineAction({
		input: z.object({
			name: z.string().min(2, "Navn må være minst 2 tegn."),
			phone: z.string().min(8, "Telefonnummeret må være minst 8 siffer."),
			email: z.string().email("Vennligst oppgi en gyldig e-postadresse."),
			message: z.string().min(10, "Beskrivelsen må være minst 10 tegn."),
			consent: z.boolean().refine((val) => val === true, {
				message: "Du må samtykke til at vi kan kontakte deg.",
			}),
			turnstileToken: z
				.string()
				.min(1, "Vennligst bekreft at du ikke er en robot."),
		}),
		handler: async (input) => {
			const verifyUrl =
				"https://challenges.cloudflare.com/turnstile/v0/siteverify";
			const formData = new FormData();
			formData.append("secret", import.meta.env.TURNSTILE_SECRET_KEY);
			formData.append("response", input.turnstileToken);

			const verifyResponse = await fetch(verifyUrl, {
				method: "POST",
				body: formData,
			});
			const verifyJson = await verifyResponse.json();

			if (!verifyJson.success) {
				throw new Error(
					"Bot-validering feilet. Vennligst last inn siden på nytt og prøv igjen.",
				);
			}

			try {
				const { error } = await resend.emails.send({
					from: "Nettside <kontakt@cod.tools>",
					to: ["nikolaitheien@gmail.com"],
					replyTo: input.email,
					subject: `Ny henvendelse fra ${input.name}`,
					html: `
						<h3>Ny melding fra nettsiden</h3>
						<p><strong>Navn:</strong> ${input.name}</p>
						<p><strong>Telefon:</strong> ${input.phone}</p>
						<p><strong>E-post:</strong> ${input.email}</p>
						<p><strong>Beskrivelse:</strong><br/> ${input.message}</p>
					`,
				});

				if (error) throw new Error(error.message);

				return { success: true };
			} catch (error) {
				throw new Error("Klarte ikke å sende e-posten. Prøv igjen senere.");
			}
		},
	}),
};
