"use client";

import { useEffect, useRef } from "react";
import { useTrackVisitMutation } from "@/src/application/query/useVisitQuery";

export function VisitorTracker() {
  const { mutate: trackVisit } = useTrackVisitMutation();
  const hasTracked = useRef(false);

  useEffect(() => {
    if (hasTracked.current) return;

    const hasVisited = sessionStorage.getItem("visited");
    if (hasVisited) return;

    hasTracked.current = true;
    sessionStorage.setItem("visited", "true");
    trackVisit();
  }, [trackVisit]);

  return null;
}
