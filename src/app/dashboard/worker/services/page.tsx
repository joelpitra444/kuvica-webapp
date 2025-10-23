import PageTitle from "@/app/ui/PageTiltle"
import SettingCard from "@/app/ui/SettingCard"

export default function Page() {
	const options: {
		id: string | number
		title: string
		description: string
		link: string
	}[] = [
		{
			id: 1,
			title: "Meus Serviços",
			description: "Gerir informação sobre os serviços oferecidos.",
			link: "/dashboard/worker/services/manage",
		},
	]

	return (
		<div className="flex flex-col gap-6 w-full h-full">
			<PageTitle
				title="Serviços"
				subtitle={"Veja todos os seus pedidos pendentes na plataforma."}
			/>

			<ul className="flex flex-col gap-6 w-2/4">
				{options.map((option) => (
					<SettingCard
						key={option.id}
						link={option.link}
						title={option.title}
						description={option.description}
					/>
				))}
			</ul>
		</div>
	)
}
