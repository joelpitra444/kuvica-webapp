export interface SkillInterface {
	id: string
	image: string
	title: string
	description: string
	serviceMedia: string[]
	startingPrice: { amount: number; currency: string }
}
