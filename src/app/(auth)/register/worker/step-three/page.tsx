import RegisterLayout from "../components/RegisterLayout";
import StepThreeForm from "../components/StepThree";

export default function Page() {
  return (
    <RegisterLayout currentStep={2}>
      <StepThreeForm />
    </RegisterLayout>
  );
}
