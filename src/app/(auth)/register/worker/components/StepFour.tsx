"use client"

import api from "@/app/api/config"
import { useRouter } from "next/navigation"
import { useForm, SubmitHandler } from "react-hook-form"
import { toast, ToastContainer } from "react-toastify"

export interface StepDataInterface {
	bornDate: string
	cities: string
	email: string
	fullname: string
	gender: "Masculino" | "Feminino" | "Outro"
	haveExperience: "Sim" | "Não"
	phoneNumber: string
	profession: string
	province: string
	services: string[]
	street: string
	yearsExperience: number
	password: string
	confirmPassword: string
}

export default function StepFourForm() {
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<StepDataInterface>()

	const password = watch("password")

	const router = useRouter()

	const onSubmit: SubmitHandler<StepDataInterface> = async (data) => {
		const firstData = sessionStorage.getItem("step-one")
		const secondData = sessionStorage.getItem("step-two")
		const thirdData = sessionStorage.getItem("step-three")

		const parsedFirstData = firstData ? JSON.parse(firstData) : {}
		const parsedSecondData = secondData ? JSON.parse(secondData) : {}
		const parsedThirdData = thirdData ? JSON.parse(thirdData) : {}

		const updatedData: StepDataInterface = {
			...parsedFirstData,
			...parsedSecondData,
			...parsedThirdData,
			...data,
		}

		const experience = Number(updatedData.yearsExperience)
		console.log(experience)

		try {
			const response = await api.post("/workers", {
				fullName: updatedData.fullname,
				email: updatedData.email,
				password: updatedData.password,
				confirmPassword: updatedData.confirmPassword,
				phoneNumber: updatedData.phoneNumber,
				serviceTypes: updatedData.services,
				location: updatedData.province,
				availability: updatedData.haveExperience,
				municipality: updatedData.cities,
				neighborhood: updatedData.province,
				profession: updatedData.profession,
				experience: experience,
				birth_date: updatedData.bornDate,
				gender: updatedData.gender,
			})

			if (response.status === 201) {
				toast.success("Registo concluído com sucesso!")
				sessionStorage.clear()
				router.push("/dashboard")
			}
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
		} catch (error: any) {
			console.error("Erro ao enviar dados:", error.response || error.message)
		}
	}
	return (
		<>
			<ToastContainer />
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col justify-center items-center gap-4 w-full"
			>
				<h2 className="text-lg text-primary font-semibold">
					Segurança e Privacidade
				</h2>

				<div className="w-full flex flex-col gap-4">
					<label className="flex flex-col text-black/50 text-sm gap-1">
						Palavra-passe
						<input
							type="password"
							{...register("password", {
								required: "Campo obrigatório",
							})}
							className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
							placeholder="Insira a sua palavra-passe"
						/>
						{errors.password && (
							<p className="text-red-500 text-sm">{errors.password.message}</p>
						)}
					</label>

					<label className="flex flex-col text-black/50 text-sm gap-1">
						Confirmar palavra-passe
						<input
							type="password"
							{...register("confirmPassword", {
								required: "Campo obrigatório",
								validate: (value) =>
									value === password || "As palavras-passe não coincidem",
							})}
							className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
							placeholder="Confirme a sua palavra-passe"
						/>
						{errors.confirmPassword && (
							<p className="text-red-500 text-sm">
								{errors.confirmPassword.message}
							</p>
						)}
					</label>

					<button type="submit" className="primary-btn px-4 py-2 w-full">
						Enviar
					</button>
				</div>
			</form>
		</>
	)
}
