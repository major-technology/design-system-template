import { Field, FieldLabel, Switch } from "@major/design-system";

export default function SwitchDisabled() {
	return (
		<Field orientation="horizontal" className="w-auto" data-disabled>
			<Switch id="sso-only" disabled />
			<FieldLabel htmlFor="sso-only">Require single sign-on</FieldLabel>
		</Field>
	);
}
