import "@/styles/globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
	title: "gravity-landing-page",
	description: "gravity-landing-page by sachinsingh2002",
};
export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
