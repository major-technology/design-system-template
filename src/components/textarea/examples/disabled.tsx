import { Field, FieldLabel, Textarea } from "@major/design-system";

export default function TextareaDisabled() {
	return (
		<Field className="max-w-sm" data-disabled>
			<FieldLabel htmlFor="delivery-notes">Delivery notes</FieldLabel>
			<Textarea id="delivery-notes" defaultValue="Leave at loading dock B. Call the site manager on arrival." disabled />
		</Field>
	);
}
