export default function ContractorRegisterPage() {
	return (
		<section className="w-full flex h-screen relative">
			<div className="w-full bg-cover bg-center flex flex-col gap-2 text-white justify-center items-center bg-[url(/hiring.jpg)] h-full">
				<div className="w-full h-full hover:backdrop-blur-xs transition-discrete duration-700 bg-black/35 hover:bg-black/45 flex flex-col justify-center items-center p-8">
					<h1 className="text-3xl font-bold drop-shadow-lg text-center">
						{"QUERES CONTRATAR UM SERVIÇO? ENTÃO BORA NESSA.".toUpperCase()}
					</h1>
					<p className="text-xl drop-shadow-lg text-center max-w-lg">
						Contrata os melhores prestadores de serviços para as tuas
						necessidades. Rápido, fácil e seguro.
					</p>
				</div>
			</div>
		</section>
	)
}
