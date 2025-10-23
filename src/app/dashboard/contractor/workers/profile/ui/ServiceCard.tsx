
import Image from "next/image";

export default function ServiceCard({title, description, onClick}: {title: string, description: string, onClick: () => void}) {
  return (
    <div className="flex flex-col bg-first-gray rounded-lg w-60 h-85">
      <Image
        src={"/unknown-cover.png"}
        alt={""}
        width={1000}
        height={1000}
        className="object-cover w-full h-1/2 rounded-t-lg"
      />

      <div className="w-full h-1/2 flex flex-col justify-between p-4">
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-third-gray">{description}</p>
        </div>

        <button className="primary-btn py-2 px-4" onClick={onClick}>Ver detalhes</button>
      </div>
    </div>
  );
}
