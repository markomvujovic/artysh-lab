import { LandingA } from "@/components/sections/LandingA";

import { LandingSwitcher } from "../options";

export { metadata } from "../options";

export default function Page() {
  return (
    <>
      <LandingA />
      <LandingSwitcher current="a" />
    </>
  );
}
