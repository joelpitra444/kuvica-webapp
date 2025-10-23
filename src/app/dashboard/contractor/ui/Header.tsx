import { Search } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation"

export default function ContractorHeader() {
	const pathname = usePathname()
	const isWorkerPage = "/dashboard/contractor/workers"

	return (
		<header
			className={`sticky top-0 border-b border-sixth-gray w-full px-6 py-3 ${
				pathname === isWorkerPage ? "justify-end" : "justify-between"
			}  flex items-center`}
		>
			<div
				className={`${
					pathname === isWorkerPage && "hidden"
				} flex items-center rounded-lg gap-2 w-1/3 px-4 py-2 text-third-gray bg-first-gray`}
			>
				<Search />
				<input
					type="text"
					placeholder="Pesquisar prestadores..."
					className="outline-none   w-full placeholder:text-third-gray placeholder:text-sm"
				/>
			</div>

			<div className="flex items-center gap-2">
				<Image
					src={"/unknown-profile.jpeg"}
					alt="Profile"
					width={100}
					height={100}
					className="object-cover rounded-full h-9 w-9"
				/>

				<span className="text-sm font-semibold text-third-gray">
					Nome do Usuário
				</span>
			</div>
		</header>
	)
}
