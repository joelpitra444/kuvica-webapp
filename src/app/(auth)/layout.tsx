import FadeGallery from "@/app/ui/FadeGallery"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
	title: "Crie sua Conta – KUVICA",
	description:
		"Cadastre-se na KUVICA e encontre os melhores prestadores de serviços para suas necessidades!",
	openGraph: {
		title: "Crie sua conta – KUVICA",
		description:
			"Junte-se à KUVICA e conecte-se a profissionais qualificados em diversas áreas!",
		url: "https://kuvica-webapp.vercel.app/create-account",
		type: "website",
		images: [
			{
				url: "https://kuvica-webapp.vercel.app/og-image.jpg",
				width: 1200,
				height: 630,
				alt: "Crie sua Conta na KUVICA",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@kuvica_app",
		title: "Crie sua Conta – KUVICA",
		description:
			"Cadastre-se e tenha acesso aos melhores prestadores de serviços!",
		images: ["https://kuvica-webapp.vercel.app/og-image.jpg"],
	},
}

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex w-full h-screen">
			<div className="w-1/2 h-full max-lg:hidden relative">
				<Link href={"/"}>
					<Image
						src={"https://kuvica.vercel.app/logo/main.png"}
						alt={"Kuvica"}
						width={80}
						height={30}
						className="absolute top-8 left-8 object-contain z-50"
					/>
				</Link>
				<FadeGallery />

				<div className="absolute bottom-0 left-0 p-12 text-white z-30 h-full w-full bg-gradient-to-b from-black/20 to-black/60 flex flex-col justify-end">
					<h2 className="text-3xl font-bold mb-2">
						Encontre os melhores profissionais
					</h2>
					<p className="text-sm">
						Junte-se à KUVICA e conecte-se a profissionais qualificados em
						diversas áreas!
					</p>
				</div>
			</div>

			<section className="bg-tertiary lg:w-1/2 w-full h-full overflow-y-auto">
				<div className="h-full"> {children}</div>
			</section>
		</div>
	)
}
