"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right";

type RevealProps = {
	children: ReactNode;
	direction?: Direction;
	delay?: number;
};

export default function Reveal({ children, direction = "up", delay = 0 }: RevealProps) {
	const offsets: Record<Direction, { x: number; y: number }> = {
		up: { x: 0, y: 24 },
		down: { x: 0, y: -24 },
		left: { x: 24, y: 0 },
		right: { x: -24, y: 0 },
	};

	return (
		<motion.div
			initial={{ opacity: 0, ...offsets[direction] }}
			whileInView={{ opacity: 1, x: 0, y: 0 }}
			transition={{ duration: 0.6, ease: "easeOut", delay }}
			viewport={{ once: true, amount: 0.2 }}
		>
			{children}
		</motion.div>
	);
}


