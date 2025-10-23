import { BreadcrumbProps } from "@/app/interface/breadcrumb"
import { StepBreadcrumbInterface } from "@/app/interface/step-breadcrumb"

export default function Breadcrumb({ currentStep }: BreadcrumbProps) {
	const steps: StepBreadcrumbInterface[] = [
		{
			label: "Step 1",
			path: "/register/worker",
		},
		{
			label: "Step 2",
			path: "/register/worker/step-two",
		},
		{
			label: "Step 3",
			path: "/register/worker/step-three",
		},
	]

	return (
		<div className="flex flex-wrap items-center w-full justify-center">
			{steps.map((step, index) => (
				<div key={step.path} className="flex items-center">
					<div className="flex flex-col justify-center items-center">
						<button
							className={`flex items-center justify-center text-sm w-6 h-6 rounded-full text-white
              ${currentStep === index ? "bg-primary" : ""}
              ${index < currentStep ? "bg-primary/60" : ""}
              ${index > currentStep ? "bg-gray-300" : ""}
            `}
						>
							{index + 1}
						</button>
					</div>

					{index < steps.length - 1 && (
						<div className="w-12 h-1 bg-gray-300 rounded-full relative mx-2">
							<div
								className={`absolute h-1 bg-primary rounded-full transition-all duration-300 
                  ${index < currentStep ? "w-full" : "w-0"}
                `}
							></div>
						</div>
					)}
				</div>
			))}
		</div>
	)
}
