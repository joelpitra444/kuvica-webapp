import HeroCaroussel from "@/app/ui/HeroCaroussel"
import PageTitle from "../../ui/PageTiltle"
import { heroData } from "@/app/data/heroData"

export default function Page() {
	return (
		<div className="w-full flex flex-col gap-4">
			<PageTitle
				title="Seja bem-vindo à Kuvica"
				subtitle={"Estamos aqui para te ajudar a conquistar seu futuro."}
			/>

			<div className="w-full">
				{heroData.map((item, index) => (
					<HeroCaroussel
						key={index}
						image={item.image}
						title={item.title}
						subtitle={item.subtitle}
					/>
				))}
			</div>
		</div>
	)
}
