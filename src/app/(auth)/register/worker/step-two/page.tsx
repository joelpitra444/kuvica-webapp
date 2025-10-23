import RegisterLayout from "../components/RegisterLayout";
import StepTwoForm from "../components/StepTwo";

export default function Page() {
  return (
    <RegisterLayout currentStep={1}>
      <StepTwoForm />
    </RegisterLayout>
  );
}
