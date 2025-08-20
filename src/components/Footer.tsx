import Link from "next/link";

export default function Footer() {
	return (
		<footer id="contact" className="mt-10 border-t border-black/5 dark:border-white/10">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
				<p className="text-foreground/70">© {new Date().getFullYear()} Navena RK. All rights reserved.</p>
				<div className="flex items-center gap-4">
					<Link href="tel:9363386566" className="hover:underline">9363386566</Link>
					<Link href="mailto:126176069@sastra.ac.in" className="hover:underline">126176069@sastra.ac.in</Link>
				</div>
			</div>
		</footer>
	);
}


