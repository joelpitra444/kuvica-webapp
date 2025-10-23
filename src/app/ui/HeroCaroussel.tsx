"use client"

import Image from "next/image"
import { Autoplay } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"

export default function HeroCaroussel({
	image,
	title,
	subtitle,
}: {
	image: string
	title: string
	subtitle: string
}) {
	return (
		<div className="w-full">
			<Swiper
				slidesPerView={1}
				autoplay={{
					delay: 2500,
					disableOnInteraction: false,
				}}
				modules={[Autoplay]}
			>
				<SwiperSlide>
					<div className="w-full relative h-62.5">
						<Image
							src={image}
							alt={"Hero Picture"}
							width={1000}
							height={259}
							className="w-full object-cover h-full rounded-lg object-top"
						/>

						<div className="h-full absolute top-0 left-0 w-full text-white bg-black/60 rounded-lg px-8.5 py-11.5 flex flex-col justify-end">
							<h1 className="text-lg font-semibold">{title}</h1>
							<p className="text-sm">{subtitle}</p>
						</div>
					</div>
				</SwiperSlide>
			</Swiper>
		</div>
	)
}
