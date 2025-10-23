import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import "./globals.css"

const montserrat = Montserrat({
	variable: "--font-montserrat",
	subsets: ["latin"],
})

export const metadata: Metadata = {
	title: "Kuvica – Encontre e Contrate Profissionais com Facilidade",
	description:
		"KUVICA conecta você aos melhores prestadores de serviços de diversos setores. Encontre profissionais qualificados e facilite seu dia a dia!",
	openGraph: {
		title: "Kuvica – Encontre e Contrate Profissionais com Facilidade",
		description:
			"Conectamos clientes a prestadores de serviços confiáveis. Encontre especialistas em diversas áreas rapidamente!",
		url: "https://kuvica-webapp.vercel.app",
		type: "website",
		images: [
			{
				url: "https://kuvica-webapp.vercel.app/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "KUVICA – Plataforma de Serviços",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@kuvica_app",
		title: "Kuvica – Encontre e Contrate Profissionais com Facilidade",
		description:
			"A maneira mais fácil e rápida de contratar serviços confiáveis!",
		images: ["https://kuvica-webapp.vercel.app/og-image.jpg"],
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="pt">
			<body className={`${montserrat.variable} antialiased`}>{children}</body>
		</html>
	)
}
