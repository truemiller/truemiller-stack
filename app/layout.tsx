import "./globals.css";

import type { Metadata } from "next";
import { siteUrl } from "./site";

export const metadata: Metadata = {
	description: "A Next.js starter with React, TypeScript, Tailwind CSS, Bun and Biome.",
	metadataBase: siteUrl,
	title: "TRUEMILLER Stack",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
