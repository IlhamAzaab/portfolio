import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * Hydration-safe "are we on the client yet?" flag.
 *
 * Returns false during SSR and the first client render, true afterwards —
 * without the setState-in-effect pattern that triggers a cascading render.
 */
export function useIsClient() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  );
}
