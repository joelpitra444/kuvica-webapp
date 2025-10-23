import ModalContainer from "@/app/ui/ModalContainer";
import Image from "next/image";

export default function ActiveOrdersModal({
  profileImg,
  serviceName,
  workerName,
  initialProposal,
  paymentMethod,
  location,
  status,
  createdAt,
  onClick,
  description,
  onClickCancel,
}: {
  profileImg: string;
  serviceName: string;
  workerName: string;
  initialProposal: string;
  paymentMethod: string;
  location: string;
  status: string;
  createdAt: string;
  onClick: () => void;
  description: string;
  onClickCancel: () => void;
}) {
  return (
    <ModalContainer>
      <div className="text-center">
        <h1 className="text-lg font-semibold">
          Detalhes da Solicitação de Prestação de Serviço
        </h1>
        <p className="text-sm">{serviceName}</p>
      </div>

      <div className="flex flex-col gap-4 w-full h-full ">
        <div className="w-full flex items-center justify-center gap-6">
          {profileImg ? (
            <Image
              src={profileImg}
              alt="Profile Image"
              width={1000}
              height={1000}
              className="rounded-lg h-25 w-25 object-cover"
            />
          ) : (
            <Image
              src={"/unknown-profile.jpeg"}
              alt={"Profile Image"}
              width={1000}
              height={1000}
              className="rounded-lg h-25 w-25 object-cover"
            />
          )}

          <ul className="flex flex-wrap w-full gap-6 text-third-gray text-sm">
            <div>
              <li className="font-semibold">Nome do prestador:{workerName}</li>
              <li className="font-semibold">Serviço: {serviceName}</li>
              <li className="font-semibold">
                Proposta Inicial:{initialProposal}
              </li>
              <li className="font-semibold">Data de criação: {createdAt}</li>
            </div>

            <div>
              <li className="font-semibold">Localização: {location}</li>
              <li className="font-semibold">Status:{status}</li>
              <li className="font-semibold">
                Forma de pagamento:{paymentMethod}
              </li>
            </div>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-third-gray text-sm">
            Descrição do pedido
          </h2>
          <p className="">{description}</p>
        </div>
      </div>

      <div className="flex w-full gap-2 h-fit">
        <button
          onClick={onClick}
          className="primary-btn py-2 w-full">
          Editar solicitação
        </button>

        <button
          onClick={onClickCancel}
          className="secondary-btn-cancel py-2 px-4 w-full">
          Cancelar solicitação
        </button>
      </div>
    </ModalContainer>
  );
}
