import { Search, SlidersHorizontal } from "lucide-react";
import PageTitle from "../../../ui/PageTiltle";
import WorkerCard from "../ui/WorkerCard";
import { workersData } from "@/app/data/workersData";

export default function Page() {
  return (
    <div className="flex flex-col gap-6 w-full relative">
      <div className="flex flex-col gap-4 w-full sticky top-0 bg-white py-4">
        <PageTitle
          title={"Prestadores de Serviço"}
          subtitle={
            "Encontre profissionais qualificados para cada necessidade, de forma rápida e segura."
          }
        />

        <div className="flex items-center w-full gap-6">
          <div
            className={`flex items-center rounded-lg gap-2 w-full px-4 py-2 text-third-gray bg-first-gray`}>
            <Search />
            <input
              type="text"
              placeholder="Pesquisar prestadores..."
              className="outline-none   w-full placeholder:text-third-gray placeholder:text-sm"
            />
          </div>

          <button className="hover:bg-fifth-gray transition-colors duration-300 cursor-pointer bg-first-gray flex rounded-lg text-sm gap-2 px-4 py-2 items-center justify-center text-third-gray">
            <SlidersHorizontal />
            Filtrar
          </button>
        </div>
      </div>

      <ul className="flex flex-wrap gap-8 px-1 w-full">
        {workersData.map((worker) => (
          <li key={worker.id}>
            <WorkerCard
              profileImage={worker.coverImg}
              fullname={worker.fullname}
              position={worker.occupation}
              location={worker.address}
              rate={worker.rate}
              link={`/dashboard/contractor/workers/profile/${worker.id}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
