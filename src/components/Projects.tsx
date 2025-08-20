"use client";
import Section from "@/components/Section";
import { motion } from "framer-motion";

const PROJECTS = [
	{
		title: "Body Fat Prediction",
		period: "Mar 2022 – Apr 2022",
		description:
			"Used feature selection to identify influential features. Achieved 82% accuracy using MSE.",
		tech: ["Python", "Pandas", "Numpy", "Scikit-learn", "Matplotlib"],
		image: "/bodyfat.png",
	},
	{
		title: "South India's Historic Temples",
		period: "Jul 2023 – Aug 2023",
		description:
			"Explored temple history, rulers, and culture. Built an interactive webpage.",
		tech: ["HTML", "CSS", "JavaScript"],
		image: "/temple.png",
	},
];

export default function Projects() {
	return (
		<Section id="projects" title="Projects" description="Selected work with emphasis on clarity and impact.">
			<div className="grid sm:grid-cols-2 gap-6">
				{PROJECTS.map((project, index) => (
					<motion.article
						key={index}
						whileHover={{ y: -4 }}
						transition={{ type: "spring", stiffness: 300, damping: 20 }}
						className="rounded-2xl border border-white/15 bg-white/5 p-0 backdrop-blur shadow-[0_8px_30px_rgba(0,0,0,0.12)] overflow-hidden"
					>
						{project.image ? (
							<div className="h-40 w-full bg-black/10">
								<img src={project.image} alt={project.title} className="h-full w-full object-cover" />
							</div>
						) : null}
						<div className="p-5">
						<div className="flex items-baseline justify-between gap-2">
							<h3 className="font-medium tracking-tight">{project.title}</h3>
							<span className="text-xs text-foreground/70">{project.period}</span>
						</div>
						<p className="text-sm mt-2 text-foreground/90">{project.description}</p>
						<ul className="mt-3 flex flex-wrap gap-2">
							{project.tech.map((t) => (
								<li key={t} className="text-[11px] px-2 py-1 rounded-md bg-black/5 dark:bg-white/10">
									{t}
								</li>
							))}
						</ul>
						</div>
					</motion.article>
				))}
			</div>
		</Section>
	);
}


