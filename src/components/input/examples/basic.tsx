import { Field, FieldLabel, Input } from "@major/design-system";

export default function InputBasic() {
	return (
		<Field className="max-w-sm">
			<FieldLabel htmlFor="customer-name">Customer name</FieldLabel>
			<Input id="customer-name" placeholder="Acme Logistics" />
		</Field>
	);
}
