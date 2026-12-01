import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HeroSwitcher } from "@/components/v1/HeroSwitcher";
import { LandingV1 } from "@/components/v1/LandingV1";
import { heroPhotos } from "@/content/hero-photos";

export function generateStaticParams() {
  return heroPhotos.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/verzija-1/hero/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: `Hero ${id.toUpperCase()} - Verzija 1 - ArtyshLab`, robots: { index: false } };
}

export default async function HeroVariantPage({ params }: PageProps<"/verzija-1/hero/[id]">) {
  const { id } = await params;
  const photo = heroPhotos.find((p) => p.id === id);
  if (!photo) notFound();

  return (
    <>
      <LandingV1 heroPhoto={photo} />
      <HeroSwitcher current={id} />
    </>
  );
}
