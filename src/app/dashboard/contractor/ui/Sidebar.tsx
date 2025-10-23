"use client"

import Image from "next/image"
import Link from "next/link"
import {
	HandCoins,
	HelpCircle,
	House,
	ListOrdered,
	LogOut,
	MessageCircle,
	PanelRightClose,
	PanelRightOpen,
	Settings,
	Star,
	Users,
} from "lucide-react"

import { NavItem } from "@/app/interface/nav-item"
import { Dispatch, SetStateAction } from "react"
import { usePathname } from "next/navigation"

export default function ContractorSidebar({
	shortSidebar,
	setShortSidebar,
}: {
	shortSidebar: boolean
	setShortSidebar: Dispatch<SetStateAction<boolean>>
}) {
	const nav_items: NavItem[] = [
		{
			name: "Página Inicial",
			icon: <House className="w-6 h-6" />,
			link: "/dashboard/contractor",
		},
		{
			name: "Prestadores",
			icon: <Users className="w-6 h-6" />,
			link: "/dashboard/contractor/workers",
		},
		{
			name: "Pedidos",
			icon: <ListOrdered className="w-6 h-6" />,
			link: "/dashboard/contractor/orders",
		},
		{
			name: "Mensagens",
			icon: <MessageCircle className="w-6 h-6" />,
			link: "/dashboard/contractor/messages",
		},
		{
			name: "Financeiro",
			icon: <HandCoins className="w-6 h-6" />,
			link: "/dashboard/contractor/financial",
		},
		{
			name: "Avaliações",
			icon: <Star className="w-6 h-6" />,
			link: "/dashboard/contractor/reviews",
		},
		{
			name: "Definições",
			icon: <Settings className="w-6 h-6" />,
			link: "/dashboard/contractor/settings",
		},
		{
			name: "Ajuda",
			icon: <HelpCircle className="w-6 h-6" />,
			link: "/dashboard/contractor/help",
		},
	]

	const pathname = usePathname()

	return (
		<aside
			className={`rounded-lg ${
			shortSidebar ? "w-1/12" : "w-2/12"
			} bg-gradient-to-b from-primary-admin via-secondary-admin to-tertiary-admin transition-all duration-1000 ease-in-out flex flex-col items-center justify-between py-6 px-2 relative`}
		>
			<div className="flex items-center justify-between">
				<Link href={"/"} className="flex items-center justify-center">
					<Image
						src={"https://kuvica.vercel.app/logo/white_on_trans.png"}
						alt={"Kuvica"}
						width={90}
						height={30}
						className="h-8 object-cover z-30"
					/>
				</Link>
			</div>

			<nav className="flex flex-col justify-center w-4/5 gap-1 text-white font-semibold">
				{nav_items.map((item, index) => (
					<Link
						key={index}
						href={item.link}
						className={`text-sm flex items-center transition-all duration-300 ease-in-out  ${
							shortSidebar ? "justify-center" : "gap-2.5"
						}  hover:bg-blue-admin/50 ${
							pathname === item.link && "bg-blue-admin"
						} rounded-md px-2.5 h-11.5`}
					>
						<span className="bg-blue-admin p-1 rounded-md">{item.icon}</span>{" "}
						<span
							className={`transition-all duration-1000 ease-in-out  ${
								shortSidebar
									? "opacity-0 w-0 overflow-hidden"
									: "opacity-100 w-auto"
							}`}
						>
							{item.name}
						</span>
					</Link>
				))}

				<button
					onClick={() => setShortSidebar(!shortSidebar)}
					className="text-white text-2xl font-bold"
				>
					{shortSidebar ? (
						<div
							className={`text-sm transition duration-200 flex items-center ${
								shortSidebar ? "justify-center" : ""
							} gap-2.5 hover:bg-white/10 rounded-md px-2.5 h-11.5`}
						>
							<PanelRightClose />
						</div>
					) : (
						<div
							className={`text-sm transition duration-200 flex items-center ${
								shortSidebar ? "justify-center" : ""
							} gap-2.5 hover:bg-white/10 rounded-md px-2.5 h-11.5`}
						>
							<span>
								<PanelRightOpen />
							</span>
							<span
								className={`transition-all duration-1000 ease-in-out  ${
									shortSidebar
										? "opacity-0 w-0 overflow-hidden"
										: "opacity-100 w-auto"
								}`}
							>
								Encurtar
							</span>
						</div>
					)}
				</button>
			</nav>

			<button
				className={`cursor-pointer text-sm w-4/5 transition duration-200 text-white flex items-center ${
					shortSidebar ? "justify-center" : ""
				} gap-2.5 hover:bg-white/10 rounded-md px-2.5 h-11.5`}
			>
				<span className="p-1 rounded-md">
					<LogOut className="w-6 h-6" />
				</span>{" "}
				{shortSidebar ? "" : "Sair da conta"}
			</button>
		</aside>
	)
}
