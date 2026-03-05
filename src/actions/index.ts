import { defineAction } from "astro:actions";
import { Resend } from "resend";
import { contactSchema } from "@/lib/schemas/contact";

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const server = {
	sendContactEmail: defineAction({
		input: contactSchema,
		handler: async (input) => {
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
