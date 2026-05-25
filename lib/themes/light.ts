import { NeonBackdrop } from "@/components/neon-backdrop";
import type { Theme } from "@/lib/themes";

// Light shares the same animated backdrop as neon; the visual difference comes
// from the [data-theme="light"] CSS-variable token swap, not a separate Backdrop.
export const light: Theme = {
  id: "light",
  name: "Light",
  Backdrop: NeonBackdrop,
};
