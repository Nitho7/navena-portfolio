import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Header() {
	return (
		<header className="sticky top-0 z-50 backdrop-blur bg-black/5 border-b border-white/10">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
				<div className="flex items-baseline gap-3">
					<h1 className="text-xl sm:text-2xl font-semibold tracking-tight">Navena RK</h1>
					<nav className="hidden md:flex items-center gap-4 text-sm text-foreground/70">
						<Link href="#education" className="hover:text-foreground">Education</Link>
						<Link href="#projects" className="hover:text-foreground">Projects</Link>
						<Link href="#skills" className="hover:text-foreground">Skills</Link>
						<Link href="#certifications" className="hover:text-foreground">Certifications</Link>
						<Link href="#contact" className="hover:text-foreground">Contact</Link>
					</nav>
				</div>
				<div className="flex items-center gap-2">
					<Link href="tel:9363386566" className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="Phone">
						<Phone className="h-4 w-4" />
					</Link>
					<Link href="mailto:126176069@sastra.ac.in" className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="Email">
						<Mail className="h-4 w-4" />
					</Link>
					<Link href="https://www.linkedin.com/in/navena" target="_blank" className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="LinkedIn">
						<Linkedin className="h-4 w-4" />
					</Link>
					<Link href="https://github.com/naveenak25" target="_blank" className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="GitHub">
						<Github className="h-4 w-4" />
					</Link>
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}


