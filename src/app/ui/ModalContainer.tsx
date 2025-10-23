export default function ModalContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed w-screen h-screen top-0 left-0 flex items-center justify-center bg-black/45 z-50">
      <div className="bg-white w-7/12 gap-4 flex flex-col max-lg:w-full max-lg:h-full max-lg:rounded-none rounded-2xl h-124 overflow-y-auto p-8 relative">
        {children}
      </div>
    </div>
  );
}
