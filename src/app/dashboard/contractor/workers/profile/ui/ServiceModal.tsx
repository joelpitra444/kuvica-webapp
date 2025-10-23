import { SkillInterface } from "@/app/interface/skills"
import { formatDescription, formatPrice } from "@/app/lib/format"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { Dispatch, SetStateAction } from "react"
import { Autoplay, Navigation } from "swiper/modules"
import { SwiperSlide, Swiper } from "swiper/react"
import "swiper/css"

export function ServicesModal({
	selectedSkill,
	setModalOpen,
	onClick
}: {
	selectedSkill: SkillInterface
	onClick: () => void
	setModalOpen: Dispatch<SetStateAction<boolean>>
}) {
	return (
		<div className="fixed w-screen h-screen top-0 left-0 flex items-center justify-center bg-black/45 z-50">
			<div className="bg-white w-7/12 flex max-lg:flex-col max-lg:w-full max-lg:h-full max-lg:rounded-none rounded-2xl h-96">
				<div className="w-1/2 h-96 max-lg:w-full max-lg:h-80 relative">
					<div className="swiper-button-next right-0 top-0 text-white">
						<ChevronRight />
					</div>

					<div className="swiper-button-prev text-white">
						<ChevronLeft />
					</div>

					<Swiper
						autoplay={{ delay: 3000, disableOnInteraction: true }}
						navigation={{
							nextEl: ".swiper-button-next",
							prevEl: ".swiper-button-prev",
						}}
						modules={[Autoplay, Navigation]}
						className="w-full h-full"
					>
						{selectedSkill.serviceMedia.map((image, idx) => (
							<SwiperSlide key={idx}>
								<Image
									src={image}
									alt={`Imagem ${idx}`}
									className="w-full h-full object-cover rounded-l-2xl max-lg:rounded-none"
									width={1000}
									height={1000}
								/>
							</SwiperSlide>
						))}
					</Swiper>
				</div>

				<div className="w-1/2 p-8 max-lg:p-6 flex flex-col justify-between h-full max-lg:w-full">
					<div className="flex flex-col gap-2">
						<h2 className="text-xl font-semibold max-lg:text-xl">
							{selectedSkill.title}
						</h2>
						<p>
							<span className="text-xs font-semibold">A partir de</span>{" "}
							{formatPrice(
								selectedSkill.startingPrice.amount,
								selectedSkill.startingPrice.currency
							)}
						</p>
						<p>{formatDescription(selectedSkill.description, 200)}</p>
					</div>

					<div className="flex w-full gap-2">
						<button
							onClick={onClick}
							className="primary-btn py-2 w-full"
						>
							Solicitar serviço
						</button>

						<button
							onClick={() => setModalOpen(false)}
							className="secondary-btn py-2 px-4 w-full"
						>
							Fechar
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}
