"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
	const [theme, setTheme] = useState<Theme>("light");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		// Initialize from localStorage or system preference
		const stored = (typeof window !== "undefined" && localStorage.getItem("theme")) as Theme | null;
		const prefersDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
		const initial: Theme = stored ?? (prefersDark ? "dark" : "light");
		setTheme(initial);
		applyTheme(initial);
		setMounted(true);
	}, []);

	function applyTheme(next: Theme) {
		const root = document.documentElement;
		if (next === "dark") {
			root.classList.add("dark");
		} else {
			root.classList.remove("dark");
		}
		localStorage.setItem("theme", next);
	}

	function toggleTheme() {
		const next = theme === "dark" ? "light" : "dark";
		setTheme(next);
		applyTheme(next);
	}

	return (
		<button
			aria-label="Toggle theme"
			onClick={toggleTheme}
			className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-black/10 dark:border-white/15 bg-white/50 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
		>
			{mounted && theme === "dark" ? (
				<Sun className="h-5 w-5" />
			) : (
				<Moon className="h-5 w-5" />
			)}
		</button>
	);
}


