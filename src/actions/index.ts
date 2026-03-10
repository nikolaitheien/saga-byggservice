import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { Resend } from "resend";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const server = {
	sendContactEmail: defineAction({
		input: z
			.object({
				name: z.string(),
				phone: z.string(),
				email: z.string(),
				message: z.string(),
				consent: z.boolean(),
				turnstileToken: z.string(),
				lang: z.string().default("no"),
			})
			.superRefine((val, ctx) => {
				const isNo = val.lang !== "en";

				if (val.name.trim().length < 2) {
					ctx.addIssue({
						code: z.ZodIssueCode.custom,
						message: isNo
							? "Navn må være minst 2 tegn."
							: "Name must be at least 2 characters.",
						path: ["name"],
					});
				}

				if (val.phone.trim().length < 8) {
					ctx.addIssue({
						code: z.ZodIssueCode.custom,
						message: isNo
							? "Telefonnummeret må være minst 8 siffer."
							: "Phone number must be at least 8 digits.",
						path: ["phone"],
					});
				}

				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if (!emailRegex.test(val.email)) {
					ctx.addIssue({
						code: z.ZodIssueCode.custom,
						message: isNo
							? "Vennligst oppgi en gyldig e-postadresse."
							: "Please enter a valid email address.",
						path: ["email"],
					});
				}

				if (val.message.trim().length < 10) {
					ctx.addIssue({
						code: z.ZodIssueCode.custom,
						message: isNo
							? "Beskrivelsen må være minst 10 tegn."
							: "The description must be at least 10 characters.",
						path: ["message"],
					});
				}

				if (val.consent !== true) {
					ctx.addIssue({
						code: z.ZodIssueCode.custom,
						message: isNo
							? "Du må samtykke til at vi kan kontakte deg."
							: "You must consent to us contacting you.",
						path: ["consent"],
					});
				}

				if (val.turnstileToken.trim().length < 1) {
					ctx.addIssue({
						code: z.ZodIssueCode.custom,
						message: isNo
							? "Vennligst bekreft at du ikke er en robot."
							: "Please confirm that you are not a robot.",
						path: ["turnstileToken"],
					});
				}
			}),
		handler: async (input) => {
			const isNo = input.lang !== "en";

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
					isNo
						? "Bot-validering feilet. Vennligst last inn siden på nytt og prøv igjen."
						: "Bot validation failed. Please reload the page and try again.",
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
				throw new Error(
					isNo
						? "Klarte ikke å sende e-posten. Prøv igjen senere."
						: "Could not send the email. Please try again later.",
				);
			}
		},
	}),
};
