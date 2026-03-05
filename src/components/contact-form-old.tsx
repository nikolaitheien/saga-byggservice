// import { useForm } from "@tanstack/react-form";
// import { Save, Send } from "lucide-react";
// import { z } from "zod";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import {
// 	Field,
// 	FieldError,
// 	FieldGroup,
// 	FieldLabel,
// } from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useFormDraft } from "@/hooks/use-form-draft";

// const contactSchema = z.object({
// 	name: z.string().min(2, "Navn må være minst 2 tegn"),
// 	phone: z.string().min(8, "Vennligst oppgi et gyldig telefonnummer"),
// 	email: z.email("Ugyldig e-postadresse"),
// 	description: z.string().min(10, "Beskriv gjerne oppdraget litt mer"),
// 	permission: z.boolean().refine((val) => val === true, {
// 		message: "Du må godta vilkårene",
// 	}),
// });
// type ContactFormValues = z.infer<typeof contactSchema>;

// export default function ContactForm() {
// 	const { saveDraft, getDraft, clearDraft } =
// 		useFormDraft<ContactFormValues>("contact-form-draft");
// 	const initialDraft = getDraft();

// 	const form = useForm({
// 		defaultValues: initialDraft || {
// 			name: "",
// 			phone: "",
// 			email: "",
// 			description: "",
// 			permission: false,
// 		},
// 		validators: {
// 			onChangeAsync: contactSchema,
// 			onChangeAsyncDebounceMs: 300,
// 		},
// 		listeners: {
// 			onChange: ({ formApi }) => {
// 				saveDraft(formApi.state.values);
// 			},
// 		},
// 		onSubmit: async ({ value }) => {
// 			console.log("Form submitted:", value);
// 			clearDraft();
// 			alert("Takk! Vi tar kontakt snart.");
// 			form.reset();
// 		},
// 	});

// 	return (
// 		<form
// 			onSubmit={(e) => {
// 				e.preventDefault();
// 				e.stopPropagation();
// 				form.handleSubmit();
// 			}}
// 			className="space-y-6"
// 			noValidate
// 		>
// 			<form.Subscribe
// 				selector={(state) => state.isDirty}
// 				children={(isDirty) =>
// 					isDirty || initialDraft ? (
// 						<div className="flex w-fit items-center rounded-md bg-secondary/50 p-2 text-muted-foreground text-xs">
// 							<Save className="mr-2 size-3" />
// 							Utkast lagres automatisk
// 						</div>
// 					) : null
// 				}
// 			/>

// 			<FieldGroup>
// 				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
// 					<form.Field
// 						name="name"
// 						children={(field) => {
// 							const isInvalid =
// 								field.state.meta.isTouched && !field.state.meta.isValid;
// 							return (
// 								<Field data-invalid={isInvalid}>
// 									<FieldLabel htmlFor={field.name}>Navn</FieldLabel>
// 									<Input
// 										id={field.name}
// 										name={field.name}
// 										value={field.state.value}
// 										onBlur={field.handleBlur}
// 										onChange={(e) => field.handleChange(e.target.value)}
// 										aria-invalid={isInvalid}
// 										placeholder="Ola Nordmann"
// 									/>
// 									{isInvalid && <FieldError errors={field.state.meta.errors} />}
// 								</Field>
// 							);
// 						}}
// 					/>

// 					<form.Field
// 						name="phone"
// 						children={(field) => {
// 							const isInvalid =
// 								field.state.meta.isTouched && !field.state.meta.isValid;
// 							return (
// 								<Field data-invalid={isInvalid}>
// 									<FieldLabel htmlFor={field.name}>Telefon</FieldLabel>
// 									<Input
// 										id={field.name}
// 										name={field.name}
// 										type="tel"
// 										value={field.state.value}
// 										onBlur={field.handleBlur}
// 										onChange={(e) => field.handleChange(e.target.value)}
// 										aria-invalid={isInvalid}
// 										placeholder="99 00 88 77"
// 									/>
// 									{isInvalid && <FieldError errors={field.state.meta.errors} />}
// 								</Field>
// 							);
// 						}}
// 					/>
// 				</div>

// 				<form.Field
// 					name="email"
// 					children={(field) => {
// 						const isInvalid =
// 							field.state.meta.isTouched && !field.state.meta.isValid;
// 						return (
// 							<Field data-invalid={isInvalid}>
// 								<FieldLabel htmlFor={field.name}>E-post</FieldLabel>
// 								<Input
// 									id={field.name}
// 									name={field.name}
// 									type="email"
// 									value={field.state.value}
// 									onBlur={field.handleBlur}
// 									onChange={(e) => field.handleChange(e.target.value)}
// 									aria-invalid={isInvalid}
// 									placeholder="din@epost.no"
// 								/>
// 								{isInvalid && <FieldError errors={field.state.meta.errors} />}
// 							</Field>
// 						);
// 					}}
// 				/>

// 				<form.Field
// 					name="description"
// 					children={(field) => {
// 						const isInvalid =
// 							field.state.meta.isTouched && !field.state.meta.isValid;
// 						return (
// 							<Field data-invalid={isInvalid}>
// 								<FieldLabel htmlFor={field.name}>Kort beskrivelse</FieldLabel>
// 								<Textarea
// 									id={field.name}
// 									name={field.name}
// 									value={field.state.value}
// 									onBlur={field.handleBlur}
// 									onChange={(e) => field.handleChange(e.target.value)}
// 									aria-invalid={isInvalid}
// 									placeholder="Hva kan vi hjelpe deg med?"
// 									className="min-h-30"
// 								/>
// 								{isInvalid && <FieldError errors={field.state.meta.errors} />}
// 							</Field>
// 						);
// 					}}
// 				/>

// 				<form.Field
// 					name="permission"
// 					children={(field) => {
// 						const isInvalid =
// 							field.state.meta.isTouched && !field.state.meta.isValid;
// 						return (
// 							<Field orientation="horizontal" data-invalid={isInvalid}>
// 								<Checkbox
// 									id={field.name}
// 									name={field.name}
// 									checked={field.state.value}
// 									onCheckedChange={(checked) => field.handleChange(!!checked)}
// 									aria-invalid={isInvalid}
// 								/>
// 								<FieldLabel htmlFor={field.name} className="font-normal">
// 									Jeg godtar å bli kontaktet
// 								</FieldLabel>
// 								{isInvalid && <FieldError errors={field.state.meta.errors} />}
// 							</Field>
// 						);
// 					}}
// 				/>
// 			</FieldGroup>

// 			<form.Subscribe
// 				selector={(state) => [state.canSubmit, state.isSubmitting]}
// 				children={([canSubmit, isSubmitting]) => (
// 					<Button type="submit" disabled={!canSubmit} className="w-full">
// 						{isSubmitting ? "Sender..." : "Send forespørsel"}
// 						<Send className="ml-2 size-4" />
// 					</Button>
// 				)}
// 			/>
// 		</form>
// 	);
// }

