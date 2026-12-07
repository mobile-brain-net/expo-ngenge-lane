import { useEffect, useState } from "react";

import { currentLaneStops, listenLaneStops, loadLaneStops, unlistenLaneStops } from "../store/laneStore";
import type { LaneStop } from "../types";

export function useLaneStop(): { stops: LaneStop[]; ready: boolean } {
  const [stops, setStops] = useState<LaneStop[]>(() => currentLaneStops());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const onChange = (next: LaneStop[]) => {
      if (alive) setStops(next);
    };
    listenLaneStops(onChange);
    void loadLaneStops().then(() => {
      if (!alive) return;
      setStops(currentLaneStops());
      setReady(true);
    });
    return () => {
      alive = false;
      unlistenLaneStops(onChange);
    };
  }, []);

  return { stops, ready };
}
