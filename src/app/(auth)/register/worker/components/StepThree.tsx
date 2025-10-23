"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm, SubmitHandler } from "react-hook-form"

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
	yearsExperience: string
}

interface ServiceInterface {
	profession: string
	services: string[]
}

export interface WorkerRegisterInterface {
	fullName: string
	email: string
	password: string
	confirmPassword: string
	phoneNumber: string
	serviceTypes: string[]
	location: string
	availability: string
	municipality: string
	neighborhood: string
	profession: string
	experience: number
	birth_date: string
	gender: "Masculino" | "Feminino" | "Outro"
}

export default function StepThreeForm() {
	const [stepData, setStepData] = useState<StepDataInterface>()
	const [professionData, setProfessionData] = useState<ServiceInterface[]>([])
	const [selectedProfession, setSelectedProfession] = useState<string>("")
	const [hasExperience, setHasExperience] = useState<string>(
		stepData?.haveExperience || ""
	)

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<StepDataInterface>({
		defaultValues: stepData
	})

	const router = useRouter()

	useEffect(() => {
		fetch("/data/services.json")
			.then((res) => res.json())
			.then((data) => setProfessionData(data))
	}, [])

	const onSubmit: SubmitHandler<StepDataInterface> = async (data) => {
		const firstData = sessionStorage.getItem("step-one")
		const secondData = sessionStorage.getItem("step-two")
		const thirdData = sessionStorage.getItem("step-three")

		const parsedFirstData = firstData ? JSON.parse(firstData) : {}
		const parsedSecondData = secondData ? JSON.parse(secondData) : {}
		const parsedThirdData = thirdData ? JSON.parse(thirdData) : {}

		const updatedData = {
			...parsedFirstData,
			...parsedSecondData,
			...parsedThirdData,
			...data,
		}

		sessionStorage.setItem("step-three", JSON.stringify(updatedData))
		setStepData(updatedData)

		console.log(updatedData)

		router.push("/register/worker/step-four")
	}

	const serviceOptions =
		professionData.find((prov) => prov.profession === selectedProfession)
			?.services || []

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="flex flex-col justify-center items-center gap-4 w-full"
		>
			<h2 className="text-lg text-primary font-semibold">
				Profissão e Serviços
			</h2>

			<div className="w-full flex flex-col gap-4">
				<label className="flex flex-col text-black/50 text-sm gap-1">
					Qual é a sua principal profissão?
					<div className="px-4 py-2 bg-white rounded-md">
						<select
							{...register("profession", {
								required: "Campo obrigatório",
							})}
							className="w-full outline-none text-sm text-black/80 placeholder:text-black/60"
							onChange={(e) => setSelectedProfession(e.target.value)}
						>
							<option value="">Selecione a sua profissão</option>
							{professionData
								.sort((a, b) => a.profession.localeCompare(b.profession))
								.map((service, index) => (
									<option key={index} value={service.profession}>
										{service.profession}
									</option>
								))}
							<option value="Outro">Outro</option>{" "}
						</select>
					</div>
					{errors.profession && (
						<p className="text-red-500 text-sm">{errors.profession.message}</p>
					)}
				</label>

				{selectedProfession && selectedProfession !== "Outro" && (
					<label className="flex flex-col text-black/50 text-sm gap-1">
						Quais serviços você oferece?
						<div className="px-4 py-2 bg-white rounded-md">
							<select
								multiple
								{...register("services", {
									required: "Campo obrigatório",
								})}
								className="w-full outline-none text-sm text-black/80 placeholder:text-black/60"
							>
								{serviceOptions
									.sort((a, b) => a.localeCompare(b))
									.map((service, index) => (
										<option key={index} value={service}>
											{service}
										</option>
									))}
								<option value={"Outro"}>Outro</option>
							</select>
						</div>
						{errors.services && (
							<p className="text-red-500 text-sm">{errors.services.message}</p>
						)}
					</label>
				)}

				<label className="flex flex-col text-black/50 text-sm gap-1">
					Você tem experiência profissional na área?
					<div className="flex gap-2 items-center">
						<label className="flex items-center justify-center gap-1">
							<input
								type="radio"
								value="Sim"
								{...register("haveExperience", {
									required: "Campo obrigatório",
								})}
								checked={hasExperience === "Sim"}
								onChange={(e) => setHasExperience(e.target.value)}
							/>
							Sim
						</label>

						<label className="flex items-center justify-center gap-1">
							<input
								type="radio"
								value="Não"
								{...register("haveExperience", {
									required: "Campo obrigatório",
								})}
								checked={hasExperience === "Não"}
								onChange={(e) => setHasExperience(e.target.value)}
							/>
							Não
						</label>
					</div>
					{errors.haveExperience && (
						<p className="text-red-500 text-sm">
							{errors.haveExperience.message}
						</p>
					)}
				</label>

				{hasExperience === "Sim" && (
					<label className="flex flex-col text-black/50 text-sm gap-1">
						Se sim, há quantos anos você trabalha nessa área?
						<input
							type="number"
							min={1}
							{...register("yearsExperience", {
								required: "Informe os anos de experiência",
							})}
							className="px-4 py-2 bg-white rounded-md text-sm text-black/80 outline-none"
						/>
						{errors.yearsExperience && (
							<p className="text-red-500 text-sm">
								{errors.yearsExperience.message}
							</p>
						)}
					</label>
				)}

				<div className="w-full flex flex-col gap-2">
					<button type="submit" className="primary-btn px-4 py-2 w-full">
						Seguinte
					</button>

					<Link
						href={"/register/worker/step-two"}
						className="tertiary-btn px-4 py-2 w-full text-center"
					>
						Voltar
					</Link>
				</div>
			</div>
		</form>
	)
}
