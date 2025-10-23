import LayoutContainer from "../../ui/LayoutContainer"

export default function WorkerLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <LayoutContainer>{children}</LayoutContainer>
}
