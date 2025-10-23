import { BreadcrumbProps } from "@/app/interface/breadcrumb"
import Link from "next/link"
import Breadcrumb from "./Breadcrumb"
import Image from "next/image"

export default function RegisterLayout({
	children,
	currentStep,
}: {
	children: React.ReactNode
} & BreadcrumbProps) {
	return (
		<div className="w-full p-8 flex flex-col justify-center items-center ">
			<div className="flex flex-col gap-4 justify-center items-center w-full max-w-xs my-12">
				<Link href={"/"} className="lg:hidden">
					<Image
						src={"https://kuvica.vercel.app/logo/main.png"}
						alt={"Kuvica"}
						width={80}
						height={30}
						className="w-30 object-contain"
					/>
				</Link>
				<div className="text-center flex-col gap-2">
					<div>
						<h1 className="text-primary font-bold text-2xl">Criar Conta</h1>
						<p className="text-black/60 text-sm">
							Bem-vindo! Insira as suas informações e seja contratado!
						</p>
					</div>
				</div>

				<Breadcrumb currentStep={currentStep} />

				{children}

				<Link
					href={"/login"}
					className="text-primary hover:text-primary/60 transition-colors duration-300"
				>
					Já tem uma conta? Entre.
				</Link>
			</div>
		</div>
	)
}
