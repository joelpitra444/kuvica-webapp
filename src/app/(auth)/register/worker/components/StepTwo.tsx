"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useForm, SubmitHandler } from "react-hook-form"

interface StepTwoInterface {
	province: string
	cities: string
	street?: string
}

interface ProvinceInterface {
	name: string
	cities: string[]
}

export default function StepTwoForm() {
	const [stepData, setStepData] = useState<StepTwoInterface>()

	useEffect(() => {
		const data = sessionStorage.getItem("step-two")
		if (data) {
			const parsedData = JSON.parse(data)
			setStepData(parsedData)
			setSelectedProvince(parsedData.province || "")
		}
	}, [])

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<StepTwoInterface>({
		defaultValues: stepData,
	})

	const [provinceData, setProvinceData] = useState<ProvinceInterface[]>([])
	const [selectedProvince, setSelectedProvince] = useState<string>("")

	useEffect(() => {
		fetch("/data/province.json")
			.then((res) => res.json())
			.then((data) => setProvinceData(data))
	}, [])

	const router = useRouter()

	const onSubmit: SubmitHandler<StepTwoInterface> = async (data) => {
		sessionStorage.setItem("step-two", JSON.stringify(data))
		router.push("/register/worker/step-three")
	}

	const cityOptions =
		provinceData.find((prov) => prov.name === selectedProvince)?.cities || []

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="flex flex-col justify-center items-center gap-4 w-full"
		>
			<h2 className="text-lg text-primary font-semibold">Localização</h2>

			<div className="w-full flex flex-col gap-4">
				<label className="flex flex-col text-black/50 text-sm gap-1">
					Província
					<div className="px-4 py-2 bg-white rounded-md">
						<select
							{...register("province", {
								required: "Campo obrigatório",
							})}
							className="w-full outline-none text-sm text-black/80 placeholder:text-black/60"
							onChange={(e) => setSelectedProvince(e.target.value)}
						>
							<option value="">Selecione a sua província</option>
							{provinceData.map((province, index) => (
								<option key={index} value={province.name}>
									{province.name}
								</option>
							))}
						</select>
					</div>
					{errors.province && (
						<p className="text-red-500 text-sm">{errors.province.message}</p>
					)}
				</label>

				<label className="flex flex-col text-black/50 text-sm gap-1">
					Município
					<div className="px-4 py-2 bg-white rounded-md">
						<select
							{...register("cities", {
								required: "Campo obrigatório",
							})}
							className="w-full outline-none text-sm text-black/80 placeholder:text-black/60"
						>
							<option value="">Selecione o seu município</option>
							{cityOptions.map((city, index) => (
								<option key={index} value={city}>
									{city}
								</option>
							))}
						</select>
					</div>
					{errors.cities && (
						<p className="text-red-500 text-sm">{errors.cities.message}</p>
					)}
				</label>

				<label className="flex flex-col text-black/50 text-sm gap-1">
					Bairro
					<input
						type="text"
						{...register("street", {
							required: "Campo obrigatório",
						})}
						className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
						placeholder={"Insira o seu bairro (opcional)"}
					/>
					{errors.street && (
						<p className="text-red-500 text-sm">{errors.street.message}</p>
					)}
				</label>

				<div className="w-full flex flex-col gap-2">
					<button type="submit" className="primary-btn px-4 py-2 w-full">
						Seguinte
					</button>

					<Link
						href={"/register/worker"}
						className="tertiary-btn px-4 py-2 w-full text-center"
					>
						Voltar
					</Link>
				</div>
			</div>
		</form>
	)
}
