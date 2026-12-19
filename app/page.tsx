import type { Metadata } from "next";
import { siteUrl } from "./site";

export const metadata: Metadata = siteUrl ? { alternates: { canonical: "/" } } : {};

export default function Home() {
	return <main>Build stuff.</main>;
}
