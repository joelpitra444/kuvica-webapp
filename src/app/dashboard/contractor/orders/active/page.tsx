"use client"

import { Search, SlidersHorizontal } from "lucide-react"
import PageTitle from "../../../../ui/PageTiltle"
import ActiveOrdersCard from "./components/ActiveOrdersCard"
import { useState } from "react"
import ActiveOrdersModal from "./components/ActiveOrdersModal"

export default function ActiveOrders() {
	const [modalOpen, setModalOpen] = useState(false)

	return (
		<div className="flex flex-col gap-2 w-full relative">
			<div className="flex flex-col gap-4 w-full sticky top-0 bg-white py-4">
				<PageTitle
					withBackLink={true}
					link="/dashboard/contractor/orders"
					title="Pedidos Ativos"
					subtitle={
						"Acompanhe os serviços que estão em andamento com os prestadores selecionados."
					}
				/>

				<div className="flex items-center w-full gap-6">
					<div
						className={`flex items-center rounded-lg gap-2 w-full px-4 py-2 text-third-gray bg-first-gray`}
					>
						<Search />
						<input
							type="text"
							placeholder="Pesquisar pedidos..."
							className="outline-none   w-full placeholder:text-third-gray placeholder:text-sm"
						/>
					</div>

					<button className="hover:bg-fifth-gray transition-colors duration-300 cursor-pointer bg-first-gray flex rounded-lg text-sm gap-2 px-4 py-2 items-center justify-center text-third-gray">
						<SlidersHorizontal />
						Filtrar
					</button>
				</div>
			</div>

			<ul className="flex flex-wrap gap-4 px-1 w-full">
				<li>
					<ActiveOrdersCard
						profileImg={""}
						name={""}
						serviceCategory={""}
						serviceName={""}
						initialProposal={""}
						location={""}
						status={""}
						createdAt={""}
						onClick={() => setModalOpen(true)}
					/>
				</li>
			</ul>

			{modalOpen && (
				<ActiveOrdersModal
					profileImg={""}
					serviceName={""}
					workerName={""}
					initialProposal={""}
					paymentMethod={""}
					location={""}
					status={""}
					createdAt={""}
					onClick={() => setModalOpen(false)}
					description={""}
					onClickCancel={() => setModalOpen(false)}
				/>
			)}
		</div>
	)
}
