import Image from "next/image"
import ModalContainer from "./ModalContainer"

export default function PaymentMethodModal({
	onMethodClick,
}: {
	onMethodClick: () => void
}) {
	const imgUrl = [
		"/visa.png",
		"/multicaixa.png",
		"/express.png",
		"/unitel-money.png",
		"/paypay.png",
		"/afrimoney.png",
	]
	return (
		<ModalContainer>
			<div className="w-full text-center">
				<h1 className="text-lg font-semibold">
					Escolha o método de pagamento <span className="text-red-500">*</span>
				</h1>
			</div>

			<ul className="flex flex-wrap w-full gap-5 justify-around">
				{imgUrl.map((item, index) => (
					<li key={index}>
						<button
							onClick={onMethodClick}
							className="p-6 rounded-lg bg-tertiary hover:bg-third-gray/25 transition-colors duration-300 cursor-pointer"
						>
							<Image
								src={item}
								alt={"Payment method picture"}
								width={2520}
								height={2000}
								className="object-cover w-38 h-25"
							/>
						</button>
					</li>
				))}
			</ul>

			<p className="text-sm text-red-500">
				* O valor será debitado parcialmente, com o objetivo de assegurar a
				segurança de ambas as partes. Caso o prestador opte por reajustar o
				valor, o montante restante deverá ser debitado, vá para a área do
				“Finaceiro” para mais informações.
			</p>
		</ModalContainer>
	)
}
