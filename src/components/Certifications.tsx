import Section from "@/components/Section";
import Link from "next/link";

export default function Certifications() {
	return (
		<Section id="certifications" title="Certifications">
			<div className="flex gap-4 overflow-x-auto snap-x pb-2">
				<article className="min-w-[280px] snap-start rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-4">
					<h3 className="text-sm font-medium">Data Analytics with Python – Prag Robotics</h3>
					<p className="text-xs text-foreground/70 mt-1">
						<Link href="#" className="underline underline-offset-2 hover:opacity-80">Link</Link>
					</p>
				</article>
			</div>
		</Section>
	);
}


