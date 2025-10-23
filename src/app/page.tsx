"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Page() {
	const [isModalOpen, setModalOpen] = useState(false)

	return (
		<section className="w-full flex h-screen relative">
			<Link href={"/"}>
				<Image
					src={"https://kuvica.vercel.app/logo/main.png"}
					alt={"Kuvica"}
					width={80}
					height={30}
					className="absolute top-8 left-8 object-contain z-30 "
				/>
			</Link>
			<div className="max-lg:hidden w-1/2 bg-center bg-[url(https://kuvica.vercel.app/images/landing/canalizador.jpg)] h-full bg-cover">
				<div className="w-full h-full hover:backdrop-blur-xs transition-discrete duration-700 bg-black/35 hover:bg-black/45 flex flex-col justify-center items-center p-12">
					<div className="text-white max-w-lg flex flex-col gap-2">
						<p className="text-xl drop-shadow-lg">Prestador de Serviços</p>
						<h1 className="text-3xl font-bold drop-shadow-lg">
							{"Estás pronto pra trabalhar e faturar? Começa agora!".toUpperCase()}
						</h1>
						<Link
							href={"/register/worker"}
							className="bg-primary/50 hover:bg-primary transition-colors duration-700 w-fit rounded-lg font-semibold px-4 py-2"
						>
							Começar agora
						</Link>
					</div>
				</div>
			</div>
			<div className="max-lg:hidden w-1/2 bg-center bg-[url(/woman-worker.jpg)] h-full bg-cover">
				<div className="w-full h-full hover:backdrop-blur-xs transition-discrete duration-700 bg-black/35 hover:bg-black/45 flex flex-col justify-center items-center p-12">
					<div className="text-white max-w-lg flex flex-col gap-2">
						<p className="text-xl drop-shadow-lg">Contratante</p>
						<h1 className="text-3xl font-bold drop-shadow-lg">
							{"PRECISAS DE ALGUM TIPO DE SERVIÇO? ENTÃO BORA NESSA.".toUpperCase()}
						</h1>

						<Link
							href={"/register/contractor"}
							className="bg-secondary/50 hover:bg-secondary transition-colors duration-700 w-fit rounded-lg font-semibold px-4 py-2"
						>
							Contratar agora
						</Link>
					</div>
				</div>
			</div>

			<div className="lg:hidden w-full bg-cover bg-center flex flex-col gap-2 text-white justify-center items-center bg-[url(/hiring.jpg)] h-full">
				<div className="w-full h-full hover:backdrop-blur-xs transition-discrete duration-700 bg-black/35 hover:bg-black/45 flex flex-col gap-2 justify-center items-center p-8">
					<div className="flex flex-col gap-4 max-w-md text-center">
						<div className="text-center">
							<h1 className="font-bold text-center text-2xl">
								Seja bem-vindo à Kuvica!
							</h1>
							<p>Encontre ou ofereça serviços com praticidade e confiança!</p>
						</div>

						<button
							onClick={() => setModalOpen(!isModalOpen)}
							className="primary-btn px-4 py-2"
						>
							Começar
						</button>

						<Link href={"/login"} className="secondary-btn px-4 py-2">
							Já tens uma conta? Iniciar sessão.
						</Link>
					</div>
				</div>
			</div>

			{isModalOpen && (
				<div
					onClick={() => setModalOpen(false)}
					className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center p-4 z-50"
				>
					<div className="lg:hidden max-w-xs w-full bg-primary p-4 rounded-md bg-center flex flex-col gap-2 absolute">
						<h1 className="text-white font-semibold text-lg text-center">
							Com qual dos dois te identificas?
						</h1>
						<Link
							href={"/register/worker"}
							className="secondary-btn px-5 py-2 text-center"
						>
							Prestador de Serviços
						</Link>
						<Link
							href={"/register/contractor"}
							className="secondary-btn px-5 py-2 text-center"
						>
							Contratante
						</Link>
					</div>
				</div>
			)}
		</section>
	)
}
