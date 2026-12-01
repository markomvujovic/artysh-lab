import type { Metadata } from "next";

import { OptionSwitcher } from "../OptionSwitcher";

/* Privremeno poređenje cele početne strane: A (Figma) i B (nova verzija). */

export const metadata: Metadata = { title: "Početna - opcije", robots: { index: false } };

const options = [
  { key: "a", label: "Figma", href: "/opcije/landing/a" },
  { key: "b", label: "Nova verzija", href: "/opcije/landing/b" },
];

export function LandingSwitcher({ current }: { current: "a" | "b" }) {
  return <OptionSwitcher label="Opcije početne strane" options={options} current={current} />;
}
