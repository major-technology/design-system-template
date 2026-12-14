import { CircleCheck, Clock, TriangleAlert } from "lucide-react";

import { Badge } from "@major/design-system";

export default function BadgeWithIcons() {
	return (
		<>
			<Badge variant="secondary">
				<CircleCheck data-icon="inline-start" />
				Delivered
			</Badge>
			<Badge variant="outline">
				<Clock data-icon="inline-start" />
				Awaiting pickup
			</Badge>
			<Badge variant="destructive">
				<TriangleAlert data-icon="inline-start" />
				Customs hold
			</Badge>
		</>
	);
}
