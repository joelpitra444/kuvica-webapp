"use client"

import api from "@/app/api/config"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { SubmitHandler, useForm } from "react-hook-form"
import { toast, ToastContainer } from "react-toastify"
import Cookies from "universal-cookie"

interface FormData {
	email: string
	password: string
}

export default function LoginForm() {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<FormData>()

	const cookies = new Cookies(null, { path: "/" })
	const router = useRouter()
	const [loading, setLoading] = useState(false)

	const onSubmit: SubmitHandler<FormData> = async (data) => {
		setLoading(true)
		try {
			const response = await api.post("/workers/login", {
				email: data.email,
				password: data.password,
			})

			if (response.status === 200) {
				cookies.set("kuvica_token", response.data.token)
				localStorage.setItem("user", JSON.stringify(response.data.worker))
				router.push("/dashboard/worker")
			}
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (error: any) {
			console.error("Login error:", error)
			if (error.response?.status === 401) {
				toast.error("Credenciais inválidas. Tente novamente.")
			} else if (error.response?.status === 400) {
				toast.error("Por favor, preencha todos os campos corretamente.")
			} else {
				toast.error("Ocorreu um erro. Por favor, tente novamente mais tarde.")
			}
			return
		} finally {
			setLoading(false)
		}
	}
	return (
		<>
			<ToastContainer />
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col justify-center items-center gap-4 w-full"
			>
				<label className="flex flex-col text-black/50 text-sm gap-1 w-full">
					Email
					<input
						type="email"
						{...register("email", {
							required: "Email é obrigatório",
						})}
						className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
						placeholder="Insira o seu email"
					/>
					{errors.email && (
						<p className="text-red-500 text-sm">{errors.email.message}</p>
					)}
				</label>

				<label className="flex flex-col text-black/50 text-sm gap-1 w-full">
					Palavra-passe
					<input
						type="password"
						{...register("password", {
							required: "Palavra-passe é obrigatória",
						})}
						className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
						placeholder="Insira a sua palavra-passe"
					/>
					{errors.password && (
						<p className="text-red-500 text-sm">{errors.password.message}</p>
					)}
				</label>

				<button type="submit" className="primary-btn px-4 py-2 w-full">
					{loading ? <div className="loader"></div> : "Iniciar sessão"}
				</button>

				<div className="flex w-full items-center gap-2 text-gray-400">
					<hr className="w-full" />
					ou
					<hr className="w-full" />
				</div>

				<button className="secondary-btn px-4 py-2 flex justify-center gap-2 w-full items-center">
					<Image
						alt="Google"
						src={"/icons/google.svg"}
						width={500}
						height={500}
						className="w-4 h-4 object-contain"
					/>{" "}
					Entre com o Google
				</button>
			</form>
		</>
	)
}
