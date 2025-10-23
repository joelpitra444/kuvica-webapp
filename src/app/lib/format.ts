export const formatPrice = (amount: number, currency: string = "AOA") => {
	return new Intl.NumberFormat("pt-AO", {
		style: "currency",
		currency: "AOA",
		minimumFractionDigits: 2,
	})
		.format(amount)
		.replace("AOA", currency)
}

export function formatName(fullname: string) {
	if (!fullname) return ""

	const names = fullname.trim().split(/\s+/)
	return names.length > 1 ? `${names[0]} ${names[1]}` : names[0]
}

export function formatDescription(description: string, maxLength: number) {
	return description.length > maxLength
		? `${description.slice(0, maxLength)}...`
		: description
}
