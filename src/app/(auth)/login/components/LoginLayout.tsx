import Image from "next/image"
import Link from "next/link"

export default function LoginLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className="w-full p-8 flex flex-col justify-center items-center h-full">
			<div className="flex flex-col gap-4 justify-center items-center w-full max-w-xs">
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
						<h1 className="text-primary font-bold text-2xl">Iniciar sessão</h1>
						<p className="text-black/60 text-sm">
							Bem-vindo de volta! Inicie sessão, contrate ou seja contratado.
						</p>
					</div>
				</div>

				{children}

				<Link
					href={"/register/worker"}
					className="text-primary hover:text-primary/60 transition-colors duration-300"
				>
					Não tem uma conta? Criar conta.
				</Link>
			</div>
		</div>
	)
}
