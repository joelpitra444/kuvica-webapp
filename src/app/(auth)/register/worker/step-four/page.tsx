import RegisterLayout from "../components/RegisterLayout";
import StepFourForm from "../components/StepFour";

export default function Page() {
  return (
    <RegisterLayout currentStep={2}>
      <StepFourForm />
    </RegisterLayout>
  );
}
