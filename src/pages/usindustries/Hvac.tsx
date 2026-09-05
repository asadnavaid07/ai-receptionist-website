import IndustryLanding from "@/components/Industry/IndustryLanding";
import { hvacConfig } from "@/data/industries/hvac";

export default function Hvac() {
  return <IndustryLanding config={hvacConfig} />;
}
