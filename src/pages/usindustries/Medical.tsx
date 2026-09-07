import IndustryLanding from "@/components/Industry/IndustryLanding";
import { medicalClinicConfig } from "@/data/industries/medical-clinic";

export default function USmedical() {
  return <IndustryLanding config={medicalClinicConfig} />;
}
