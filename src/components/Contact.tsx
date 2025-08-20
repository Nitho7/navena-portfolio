"use client";

import Section from "@/components/Section";
import Link from "next/link";
import { Github, Linkedin, Mail, Phone, Send, FileDown } from "lucide-react";
import { FormEvent, useState } from "react";

export default function Contact() {
	const [sending, setSending] = useState(false);

	function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") || "");
		const email = String(data.get("email") || "");
		const message = String(data.get("message") || "");
		const subject = encodeURIComponent(`Portfolio contact from ${name}`);
		const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
		setSending(true);
		window.location.href = `mailto:126176069@sastra.ac.in?subject=${subject}&body=${body}`;
		setTimeout(() => setSending(false), 600);
	}

	return (
		<Section id="contact" title="Contact" description="Have a question or want to work together?">
			<div className="grid gap-6 md:grid-cols-2">
				<div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-5">
					<h3 className="text-sm font-medium tracking-tight mb-3">Reach me directly</h3>
					<div className="space-y-2">
						<a href="tel:9363386566" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 transition">
							<Phone className="h-4 w-4" /> 9363386566
						</a>
						<a href="mailto:126176069@sastra.ac.in" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 transition">
							<Mail className="h-4 w-4" /> 126176069@sastra.ac.in
						</a>
						<Link href="https://www.linkedin.com/in/navena" target="_blank" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 transition">
							<Linkedin className="h-4 w-4" /> LinkedIn
						</Link>
						<Link href="https://github.com/naveenak25" target="_blank" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 transition">
							<Github className="h-4 w-4" /> GitHub
						</Link>
						<Link href="/Navena.pdf" download className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 transition">
							<FileDown className="h-4 w-4" /> Download Resume
						</Link>
					</div>
				</div>
				<form onSubmit={onSubmit} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-5">
					<h3 className="text-sm font-medium tracking-tight mb-3">Send a message</h3>
					<div className="grid gap-3">
						<label className="text-xs text-foreground/70">Name
							<input name="name" required className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Your name" />
						</label>
						<label className="text-xs text-foreground/70">Email
							<input name="email" type="email" required className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="you@example.com" />
						</label>
						<label className="text-xs text-foreground/70">Message
							<textarea name="message" rows={4} required className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20" placeholder="Say hello..." />
						</label>
						<button disabled={sending} className="inline-flex items-center justify-center gap-2 rounded-xl bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-60">
							<Send className="h-4 w-4" /> {sending ? "Opening mail..." : "Send"}
						</button>
					</div>
				</form>
			</div>
		</Section>
	);
}


