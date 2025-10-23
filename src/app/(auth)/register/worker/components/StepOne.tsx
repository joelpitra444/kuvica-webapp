"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

interface StepOneInterface {
  fullname: string;
  bornDate: string;
  gender: "Masculino" | "Feminino" | "";
  phoneNumber: string;
  email: string;
}

export default function StepOneForm() {
  const [stepData, setStepData] = useState<StepOneInterface>({
    fullname: "",
    bornDate: "",
    gender: "",
    phoneNumber: "",
    email: "",
  });

  useEffect(() => {
    const data = sessionStorage.getItem("step-one");
    if (data) {
      setStepData(JSON.parse(data));
    }
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StepOneInterface>({
    defaultValues: stepData,
  });

  const router = useRouter();

  const onSubmit: SubmitHandler<StepOneInterface> = async (data) => {
    sessionStorage.setItem("step-one", JSON.stringify(data));
    router.push("/register/worker/step-two");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col justify-center items-center gap-4 w-full">
      <h2 className="text-lg text-primary font-semibold">
        Informações Pessoais
      </h2>

      <div className="w-full flex flex-col gap-4">
        <label className="flex flex-col text-black/50 text-sm gap-1">
          Nome completo
          <input
            type="text"
            value={stepData.fullname}
            {...register("fullname", {
              required: "Campo obrigatório",
            })}
            className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
            placeholder="Insira o seu nome completo"
          />
          {errors.fullname && (
            <p className="text-red-500 text-sm">{errors.fullname.message}</p>
          )}
        </label>

        <label className="flex flex-col text-black/50 text-sm gap-1">
          Data de nascimento
          <input
            type="date"
            value={stepData.bornDate}
            {...register("bornDate", {
              required: "Campo obrigatório",
            })}
            className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
          />
          {errors.bornDate && (
            <p className="text-red-500 text-sm">{errors.bornDate.message}</p>
          )}
        </label>

        <label className="flex flex-col text-black/50 text-sm gap-1">
          Gênero
          <div className="px-4 py-2 bg-white rounded-md">
            <select
              {...register("gender", {
                required: "Campo obrigatório",
              })}
              className="w-full outline-none text-sm text-black/80 placeholder:text-black/60">
              <option value="">Selecione o seu gênero</option>
              <option value="Masculino">Masculino</option>
              <option value="Feminino">Feminino</option>
            </select>
          </div>
          {errors.gender && (
            <p className="text-red-500 text-sm">{errors.gender.message}</p>
          )}
        </label>

        <label className="flex flex-col text-black/50 text-sm gap-1">
          Telefone
          <input
            type="tel"
            value={stepData.phoneNumber}
            {...register("phoneNumber", {
              required: "Campo obrigatório",
            })}
            className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
            placeholder="Ex: +244 923 456 789"
          />
          {errors.phoneNumber && (
            <p className="text-red-500 text-sm">{errors.phoneNumber.message}</p>
          )}
        </label>

        <label className="flex flex-col text-black/50 text-sm gap-1">
          Email
          <input
            type="email"
            {...register("email", {
              required: "Campo obrigatório",
            })}
            value={stepData.email}
            className="px-4 py-2 bg-white rounded-md outline-none text-sm text-black/80 placeholder:text-black/60"
            placeholder="Insira o seu email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </label>

        <button
          type="submit"
          className="primary-btn px-4 py-2 w-full">
          Seguinte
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
      </div>
    </form>
  );
}
