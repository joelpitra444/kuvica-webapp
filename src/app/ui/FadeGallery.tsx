"use client"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import "swiper/css/effect-fade"
import { Autoplay, EffectFade } from "swiper/modules"

export default function FadeGallery() {
	return (
		<Swiper
			modules={[EffectFade, Autoplay]}
			spaceBetween={30}
			effect={"fade"}
			autoplay={{
				delay: 3000,
				disableOnInteraction: false,
			}}
			className="w-full h-full"
		>
			{["/hiring.jpg", "/og-image.jpg", "/woman-worker.jpg"].map((item) => (
				<SwiperSlide key={Math.random()}>
					<Image
						src={item}
						alt={"Kuvica Pictures"}
						width={1000}
						height={1000}
						className="w-full h-full object-center object-cover"
					/>
				</SwiperSlide>
			))}
		</Swiper>
	)
}
