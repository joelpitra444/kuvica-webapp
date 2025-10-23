import Image from "next/image";
import Link from "next/link";

export default function WorkerCard({
  profileImage,
  fullname,
  position,
  location,
  rate,
  link,
}: {
  profileImage?: string;
  fullname?: string;
  position: string;
  location: string;
  rate: number;
  link: string;
}) {
  return (
    <div className="flex flex-col w-54 h-75.5 items-center bg-first-gray rounded-lg shadow-xs shadow-third-gray">
      {profileImage ? (
        <Image
          src={profileImage}
          alt="Profile"
          width={1000}
          height={1000}
          className="object-cover object-top h-1/2 w-full rounded-t-lg"
        />
      ) : (
        <Image
          src={"/unknown-profile.jpeg"}
          alt="Profile"
          width={1000}
          height={1000}
          className="object-cover h-1/2 w-full rounded-t-lg"
        />
      )}

      <div className="flex flex-col justify-between h-1/2 w-full px-4 py-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-third-gray">
            Nome: {fullname}
          </span>

          <span className="text-xs font-normal text-third-gray">
            Profissão: {position}
          </span>

          <span className="text-xs font-normal text-third-gray">
            Localização: {location}
          </span>

          <span className="text-xs font-normal text-third-gray">
            Avaliação: {rate} de 5
          </span>
        </div>

        <Link
          href={link}
          className="bg-primary-admin text-center hover:bg-transparent border-primary-admin hover:text-primary-admin transition-colors duration-300 cursor-pointer border text-white text-sm px-4 py-2 rounded-md">
          Ver perfil
        </Link>
      </div>
    </div>
  );
}
