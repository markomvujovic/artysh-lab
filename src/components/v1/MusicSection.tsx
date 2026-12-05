import type { MusicVariantId } from "@/content/music-variants";

import { MusicStack } from "./MusicV1";
import {
  MusicExpand,
  MusicFeature,
  MusicGrid,
  MusicTabs,
  MusicTilted,
} from "./MusicVariants";

/**
 * Bira varijantu sekcije „Zašto muzika“. Izabrana je 3 (nakrivljene kartice);
 * ostale su sačuvane za kasnije poređenje (vidi src/content/music-variants.ts).
 */
export function MusicSection({ variant = "3" }: { variant?: MusicVariantId }) {
  switch (variant) {
    case "1":
      return <MusicFeature />;
    case "2":
      return <MusicTabs />;
    case "3":
      return <MusicTilted />;
    case "4":
      return <MusicExpand />;
    case "5":
      return <MusicGrid />;
    default:
      return <MusicStack />;
  }
}
