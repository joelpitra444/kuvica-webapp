import RegisterLayout from "./components/RegisterLayout";
import StepOneForm from "./components/StepOne";

export default function RegisterPage() {
  return (
    <RegisterLayout currentStep={0}>
      <StepOneForm />
    </RegisterLayout>
  );
}
