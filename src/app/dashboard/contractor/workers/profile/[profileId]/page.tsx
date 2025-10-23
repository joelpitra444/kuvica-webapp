"use client";

import { MoveLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { use, useState } from "react";
import ServiceCard from "../ui/ServiceCard";
import { ServicesModal } from "../ui/ServiceModal";
import { SkillInterface } from "@/app/interface/skills";
import { workersData } from "@/app/data/workersData";
import AskServiceModal from "../ui/AskServiceModal";
import PaymentMethodModal from "@/app/ui/PaymentMethodModal";
import ModalContainer from "@/app/ui/ModalContainer";

export default function WorkerProfile({
  params,
}: {
  params: Promise<{ profileId: string }>;
}) {
  const { profileId } = use(params);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<SkillInterface | null>(
    null
  );
  const [askService, setAskService] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(false);
  const [sucessModal, setSucessModal] = useState(false);
  const [withServiceProposal, setWithServiceProposal] = useState(false);

  const openModal = (skill: SkillInterface) => {
    setSelectedSkill(skill);
    setModalOpen(true);
  };

  const worker = workersData.find((worker) => worker.id === profileId);

  if (!worker) {
    return <p>Trabalhador não encontrado!</p>;
  }

  const handleClickAskForService = () => {
    setModalOpen(false);
    setWithServiceProposal(false);
    setAskService(true);
  };

  const handleClickSendProposal = () => {
    setAskService(true);
    setWithServiceProposal(true);
  };

  const handlePaymentMethod = () => {
    setAskService(false);
    setPaymentMethod(true);
  };

  return (
    <div className="flex flex-col gap-4 relative">
      <Link
        href={"/dashboard/contractor/workers"}
        className="z-20 p-2 absolute top-6 left-6 flex items-center rounded-md gap-2 text-third-gray hover:bg-fifth-gray/50 transition-colors duration-300 cursor-pointer">
        <MoveLeft />
      </Link>

      <div className="relative h-72.5">
        <Image
          src={"/unknown-cover.png"}
          alt={"Cover"}
          width={2000}
          height={1000}
          className="w-full h-61 bg-[#cfcece]"
        />

        <Image
          src={worker.coverImg || "/unknown-profile.jpeg"}
          alt={""}
          width={2000}
          height={1000}
          className="absolute bottom-0 left-6 h-33.5 w-36 rounded-2xl object-cover object-top"
        />
      </div>

      <div className="px-6 py-2 flex gap-12">
        <div className="flex flex-col gap-2 w-2/3">
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold">
              {worker.fullname || "Nome do Trabalhador"}
            </h1>
            <span className="font-semibold">{worker.occupation}</span>
          </div>

          <span className="text-sm text-third-gray">{worker.address}</span>

          <div className="flex flex-col">
            <h2 className="font-semibold">Biografia</h2>

            <p className="text-sm text-third-gray">
              {worker.biography || "Biografia não disponível."}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-2/5">
          <button
            className="primary-btn text-sm px-4 py-2 rounded-md"
            onClick={handleClickSendProposal}>
            Enviar proposta
          </button>

          <button className="bg-fifth-gray text-center hover:bg-third-gray/24 text-third-gray transition-colors duration-300 cursor-pointer text-sm px-4 py-2 rounded-md">
            Ver avaliações
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-6 py-2">
        <h2 className="font-semibold">Serviços</h2>

        <ul>
          {worker.skills.map((service) => (
            <li key={service.id}>
              <ServiceCard
                title={service.title}
                description={service.description}
                onClick={() => openModal(service)}
              />
            </li>
          ))}
        </ul>
      </div>

      {isModalOpen && selectedSkill && (
        <ServicesModal
          selectedSkill={selectedSkill}
          setModalOpen={setModalOpen}
          onClick={handleClickAskForService}
        />
      )}

      {askService && (
        <AskServiceModal
          onClick={handlePaymentMethod}
          setClose={() => setAskService(false)}
          withServiceProposal={withServiceProposal}
          skills={worker.skills}
        />
      )}

      {paymentMethod && (
        <PaymentMethodModal
          onMethodClick={() => {
            setPaymentMethod(false);
            setSucessModal(true);
          }}
        />
      )}

      {sucessModal && (
        <ModalContainer>
          <div className="flex-col flex w-full text-center items-center justify-center gap-5 my-auto">
            <Image
              src={"/success.png"}
              alt={"Success"}
              width={100}
              height={100}
              className="object-contain"
            />

            <div className="w-2/3">
              <h1 className="font-semibold text-lg">
                Seu pedido foi concluído com sucesso.
              </h1>
              <p>
                Nota: Agora vamos aguardar a resposta do prestador. Caso ele não
                responda em até dois dias, o valor pago ficará disponível na sua
                conta Kuvica e poderá ser retirado a qualquer momento.
              </p>
            </div>

            <button
              className="primary-btn py-2 px-4 w-1/2"
              onClick={() => setSucessModal(false)}>
              OK
            </button>
          </div>
        </ModalContainer>
      )}
    </div>
  );
}
