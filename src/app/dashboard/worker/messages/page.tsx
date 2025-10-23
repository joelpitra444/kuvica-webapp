"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

interface Message {
	id: number
	sender: "me" | "bot"
	content: string
}

export default function ChatPage() {
	const [messages, setMessages] = useState<Message[]>([])
	const [input, setInput] = useState("")
	const messagesEndRef = useRef<HTMLDivElement>(null)

	const sendMessage = () => {
		if (!input.trim()) return

		const newMessage: Message = {
			id: Date.now(),
			sender: "me",
			content: input,
		}

		setMessages((prev) => [...prev, newMessage])
		setInput("")

		setTimeout(() => {
			const botReply: Message = {
				id: Date.now() + 1,
				sender: "bot",
				content: "Recebido: " + newMessage.content,
			}
			setMessages((prev) => [...prev, botReply])
		}, 1000)
	}

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") {
			sendMessage()
		}
	}

	useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
	}, [messages])

	return (
		<div className="relative">
			<div className="flex w-full py-2 items-center gap-3 sticky top-0 bg-white">
				<Image
					src={"/unknown-profile.jpeg"}
					alt={"Profile"}
					width={100}
					height={100}
					className="rounded-full bg-gray-100 h-12 w-12"
				/>
				<span className="font-semibold">Nome do contratante</span>
			</div>

			<div className="flex-1 overflow-y-auto">
				{messages.map((msg) => (
					<div
						key={msg.id}
						className={`mb-2 p-2 rounded max-w-xs ${
							msg.sender === "me"
								? "bg-fourth text-white self-end ml-auto"
								: "bg-gray-200 text-black self-start"
						}`}
					>
						{msg.content}
					</div>
				))}
				<div ref={messagesEndRef} />
			</div>

			<div className="flex py-4 sticky bottom-0 bg-white">
				<input
					type="text"
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder="Digite uma mensagem..."
					className="flex-1 px-4 py-2  bg-gray-100 rounded-l outline-none"
				/>

				<button
					onClick={sendMessage}
					className="bg-fourth text-white px-4 rounded-r hover:bg-fourth"
				>
					Enviar
				</button>
			</div>
		</div>
	)
}
