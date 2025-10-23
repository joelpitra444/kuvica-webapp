"use client";

import { useState } from "react";
import ContractorHeader from "../dashboard/contractor/ui/Header";
import ContractorSidebar from "../dashboard/contractor/ui/Sidebar";
import { usePathname } from "next/navigation";
import WorkerHeader from "../dashboard/worker/ui/Header";
import WorkerSidebar from "../dashboard/worker/ui/Sidebar";

export default function LayoutContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const [shortSidebar, setShortSidebar] = useState(false);

  const pathname = usePathname();

  return (
    <div className="bg-fifth-gray">
      <div className="h-screen flex gap-2 p-2 ">
        {pathname.includes("/dashboard/worker") ? (
          <WorkerSidebar
            setShortSidebar={setShortSidebar}
            shortSidebar={shortSidebar}
          />
        ) : (
          <ContractorSidebar
            setShortSidebar={setShortSidebar}
            shortSidebar={shortSidebar}
          />
        )}

        <div
          className={` ${
            shortSidebar ? "w-11/12" : "w-10/12"
          }  flex flex-col justify-center items-center bg-white rounded-lg shadow-md transition-all duration-1000 ease-in-out `}>
          {pathname.includes("/dashboard/worker") ? (
            <WorkerHeader />
          ) : (
            <ContractorHeader />
          )}

          <main className="w-full h-full overflow-y-auto">
            <div className="px-6 py-4 ">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
