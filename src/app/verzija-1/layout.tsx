import { FooterV1 } from "@/components/v1/FooterV1";
import { HeaderV1 } from "@/components/v1/HeaderV1";
import { MotionProvider } from "@/components/v1/motion";

export default function V1Layout({ children }: LayoutProps<"/verzija-1">) {
  return (
    <MotionProvider>
      <HeaderV1 />
      <main className="flex-1">{children}</main>
      <FooterV1 />
    </MotionProvider>
  );
}
