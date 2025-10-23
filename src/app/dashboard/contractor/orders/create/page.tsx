import PageTitle from "../../../../ui/PageTiltle"

export default function CreateOrder() {
	return (
		<div className="flex flex-col gap-6 w-full h-full">
			<PageTitle
				withBackLink={true}
				link="/dashboard/contractor/orders"
				title="Criar Pedido"
				subtitle={"Publique pedidos e receba propostas de prestadores."}
			/>

			<form className="flex flex-col gap-4 w-full h-full">
				<label className="label-form">
					<span>Categoria do Serviço</span>
					<div className="div-select">
						<select>
							<option value="">Selecione uma categoria</option>
							<option value="categoria1">Categoria 1</option>
							<option value="categoria2">Categoria 2</option>
							<option value="categoria3">Categoria 3</option>
						</select>
					</div>
				</label>

				<label className="label-form">
					<span>Serviço</span>
					<div className="div-select">
						<select>
							<option value="">Selecione o tipo de serviço</option>
							<option value="categoria1">Categoria 1</option>
							<option value="categoria2">Categoria 2</option>
							<option value="categoria3">Categoria 3</option>
						</select>
					</div>
				</label>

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

				<button className="primary-btn px-4 py-2">Publicar</button>
			</form>
		</div>
	)
}
