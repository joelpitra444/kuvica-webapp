import { MoveRight } from "lucide-react"
import Link from "next/link"

export default function SettingCard({
	link,
	title,
	description,
}: {
	link: string
	title: string
	description: string
}) {
	return (
		<li>
			<Link
				href={link}
				className="flex flex-col hover:cursor-pointer bg-first-gray hover:bg-second-gray/20  p-4 rounded-lg hover:shadow-xs transition-all duration-300 ease-in-out"
			>
				<span className="flex items-center justify-between ">
					<h2 className="font-semibold">{title}</h2>
					<MoveRight />
				</span>

				<p className="text-seventh-gray text-sm max-w-67.5">{description}</p>
			</Link>
		</li>
	)
}
