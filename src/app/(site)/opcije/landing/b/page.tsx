import { LandingB } from "@/components/landing-b/LandingB";

import { LandingSwitcher } from "../options";

export { metadata } from "../options";

export default function Page() {
  return (
    <>
      <LandingB />
      <LandingSwitcher current="b" />
    </>
  );
}
