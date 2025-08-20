import Section from "@/components/Section";

const EDUCATION = [
	{
		school: "SASTRA UNIVERSITY",
		program: "Master of Computer Application",
		period: "2024–2026",
		detail: "Cumulative GPA: 6.2 (till 2nd semester)",
	},
	{
		school: "PERIYAR MANIAMMAI INSTITUTE OF SCIENCE AND TECHNOLOGY",
		program: "Bachelor of Computer Application",
		period: "2021–2024",
		detail: "Cumulative GPA: 8.84",
	},
	{
		school: "SRI SHANMUKA MATRIC HIGHER SECONDARY SCHOOL",
		program: "Senior Secondary",
		period: "2019–2021",
		detail: "Percentage: 86%",
	},
];

export default function Education() {
	return (
		<Section id="education" title="Education" description="Academic background in computer applications and foundational studies.">
			<ol className="relative border-s border-white/15 pl-6">
				{EDUCATION.map((item, idx) => (
					<li key={idx} className="mb-8 last:mb-0">
						<span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-foreground/80" />
						<div className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur transition hover:bg-white/10">
							<div className="flex flex-wrap items-baseline justify-between gap-2">
								<h3 className="font-medium tracking-tight">{item.school}</h3>
								<span className="text-xs text-foreground/70">{item.period}</span>
							</div>
							<p className="text-sm mt-1">{item.program}</p>
							<p className="text-sm text-foreground/70">{item.detail}</p>
						</div>
					</li>
				))}
			</ol>
		</Section>
	);
}


