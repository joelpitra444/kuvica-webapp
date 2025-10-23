import { SkillInterface } from "@/app/interface/skills";
import ModalContainer from "@/app/ui/ModalContainer";
import { X } from "lucide-react";

export default function AskServiceModal({
  onClick,
  setClose,
  withServiceProposal = false,
  skills,
}: {
  onClick: () => void;
  setClose: () => void;
  withServiceProposal?: boolean;
  skills?: SkillInterface[];
}) {
  return (
    <ModalContainer>
      <button
        className="cursor-pointer p-2 absolute top-4 right-4 rounded-md hover:bg-fifth-gray/50 transition-colors duration-300"
        onClick={setClose}>
        <X />
      </button>
      <div className="text-center">
        <h1 className="text-lg font-semibold">
          Formulário de Solicitação de Prestação de Serviço
        </h1>
      </div>

      <form className="flex flex-col gap-4 w-full">
        {withServiceProposal && (
          <label className="label-form">
            <span>
              Tipo de Serviço <span className="text-red-500">*</span>
            </span>
            <div className="input-form">
              <select className="w-full h-full bg-transparent outline-none">
                <option value="">Selecione o tipo de serviço</option>
                {skills?.map((service) => (
                  <option
                    key={service.id}
                    value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
          </label>
        )}

        <label className="label-form">
          <span>
            Proposta Inicial <span className="text-red-500">*</span>
          </span>
          <input
            type="number"
            min={1}
            className="input-form"
            placeholder="Ex.: 10 000 Kz"
          />
        </label>

        <label className="label-form">
          <span>Localização</span>
          <input
            type="text"
            min={1}
            className="input-form"
            placeholder="Ex.: Na rua x, junto ao prédio x..."
          />
        </label>

        <label className="label-form">
          <span>Descrição do Serviço</span>
          <textarea
            className="textarea-form"
            placeholder="Descreva o serviço que você precisa."
            rows={4}
          />
        </label>

        <span className="text-xs text-red-500">
          * O preço pode ser alterado caso o prestador decida ajustar com base
          na sua proposta.
        </span>

        <button
          className="primary-btn px-4 py-2"
          onClick={onClick}>
          Seguinte
        </button>
      </form>
    </ModalContainer>
  );
}
