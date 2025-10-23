import Image from "next/image";

export default function ActiveOrdersCard({
  profileImg,
  name,
  serviceCategory,
  serviceName,
  initialProposal,
  location,
  status,
  createdAt,
  onClick,
}: {
  profileImg: string;
  name: string;
  serviceCategory: string;
  serviceName: string;
  initialProposal: string;
  location: string;
  status: string;
  createdAt: string;
    onClick: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 bg-first-gray rounded-lg p-4 min-w-64">
      <div className="flex items-center gap-4">
        {profileImg ? (
          <Image
            src={profileImg}
            alt="Profile Image"
            width={50}
            height={50}
            className="rounded-full"
          />
        ) : (
          <Image
            src={"/unknown-profile.jpeg"}
            alt={"Profile Image"}
            width={1000}
            height={1000}
            className="rounded-full h-12 w-12 object-cover"
          />
        )}

        <p>{name}</p>
      </div>

      <div className="flex flex-col gap-2 text-sm">
        <p>
          Categoria do Serviço:{" "}
          <span className="text-third-gray">{serviceCategory}</span>
        </p>

        <p>
          Serviço: <span className="text-third-gray">{serviceName}</span>
        </p>

        <p>
          Proposta Inicial:{" "}
          <span className="text-third-gray">{initialProposal} Kz</span>
        </p>

        <p>
          Localização: <span className="text-third-gray">{location}</span>
        </p>

        <p>
          Status: <span className="text-third-gray">{status}</span>
        </p>

        <p>
          Feito em: <span className="text-third-gray">{createdAt}</span>
        </p>
      </div>

      <button className="primary-btn px-4 py-2" onClick={onClick}>Ver detalhes</button>
    </div>
  );
}
