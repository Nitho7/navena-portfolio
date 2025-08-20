import { ReactNode } from "react";

type SectionProps = {
	children: ReactNode;
	id?: string;
	title: string;
	description?: string;
};

export default function Section({ children, id, title, description }: SectionProps) {
	return (
		<section id={id} className="scroll-mt-24">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
				<div className="mb-6">
					<h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
					{description ? (
						<p className="mt-1 text-sm text-foreground/70 max-w-2xl">{description}</p>
					) : null}
				</div>
				{children}
			</div>
		</section>
	);
}


