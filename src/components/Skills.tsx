import Section from "@/components/Section";
import { Cpu, Cloud, Globe, Database, Wrench, Languages, Sparkles } from "lucide-react";

type SkillGroup = { category: string; items: string[]; icon: React.ComponentType<{ className?: string }>; };

const SKILLS: Array<SkillGroup> = [
	{ category: "Programming", items: ["Java", "Python", "C++"], icon: Cpu },
	{ category: "Cloud", items: ["AWS"], icon: Cloud },
	{ category: "Web", items: ["HTML", "CSS", "JavaScript", "Ruby", "VBScript"], icon: Globe },
	{ category: "Database", items: ["MySQL"], icon: Database },
	{ category: "Tools", items: ["VS Code", "PyCharm", "Git", "GitHub", "Data Studio"], icon: Wrench },
	{ category: "Spoken Languages", items: ["English", "Tamil", "Hindi"], icon: Languages },
	{ category: "Soft Skills", items: ["Communication", "Problem-Solving", "Adaptability", "Time Management"], icon: Sparkles },
];

export default function Skills() {
	return (
		<Section id="skills" title="Skills" description="Technologies and strengths that I work with.">
			<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{SKILLS.map((group) => {
					const Icon = group.icon;
					return (
					<div key={group.category} className="rounded-2xl border border-white/15 p-4 bg-white/5 backdrop-blur">
						<h3 className="text-sm font-medium tracking-tight flex items-center gap-2"><Icon className="h-4 w-4" /> {group.category}</h3>
						<ul className="mt-2 flex flex-wrap gap-2">
							{group.items.map((item) => (
								<li key={item} className="text-[11px] px-2 py-1 rounded-md bg-black/5 dark:bg-white/10">
									{item}
								</li>
							))}
						</ul>
					</div>
					);
				})}
			</div>
		</Section>
	);
}


