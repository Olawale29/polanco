"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CategoryId, Vehicle } from "@/types/vehicle";
import { vehicles } from "@/data/vehicles";
import { RUNWAY_DURATION } from "@/lib/animations";
import { useReducedMotion } from "./useMediaQuery";
import { playEngineAudio, stopEngineAudio } from "./useEngineAudio";

export type CategoryFilter = CategoryId | "all";

/** How long the runway lingers on each car before advancing on its own. */
const AUTOPLAY_DWELL_MS = 6000;

interface ShowroomState {
  filter: CategoryFilter;
  list: Vehicle[];
  activeIndex: number;
  active: Vehicle;
  /** +1 when moving forward through the runway, -1 when going back. */
  direction: 1 | -1;
  detailsId: string | null;
  setFilter: (f: CategoryFilter) => void;
  select: (id: string) => void;
  next: () => void;
  prev: () => void;
  openDetails: (id: string) => void;
  closeDetails: () => void;
  /** Select a vehicle and bring the runway into view. */
  showOnRunway: (id: string) => void;
  /** Pause/resume the self-advancing runway, e.g. while the pointer is over it. */
  setAutoplayPaused: (paused: boolean) => void;
}

const ShowroomContext = createContext<ShowroomState | null>(null);

export function ShowroomProvider({ children }: { children: ReactNode }) {
  const [filter, setFilterState] = useState<CategoryFilter>("all");
  const [activeId, setActiveId] = useState<string>(vehicles[0].id);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [heroInView, setHeroInView] = useState(true);

  const list = useMemo(
    () => (filter === "all" ? vehicles : vehicles.filter((v) => v.category === filter)),
    [filter],
  );

  // Keep the selection valid when the filter changes.
  const activeIndex = Math.max(0, list.findIndex((v) => v.id === activeId));
  const active = list[activeIndex];

  // Rev the featured car's engine once it has settled into place on the
  // runway. Skipped on first mount: that's a page load, not a slide. Also
  // skipped while the hero itself is scrolled out of view — see below.
  const reducedMotion = useReducedMotion();
  const settledId = useRef(activeId);
  useEffect(() => {
    if (settledId.current === active.id) return;
    settledId.current = active.id;
    if (!heroInView) return;
    const delay = (reducedMotion ? 0.25 : RUNWAY_DURATION) * 1000;
    const timer = window.setTimeout(() => {
      playEngineAudio(active.id, active.engineSound);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [active, reducedMotion, heroInView]);

  // Pause auto-advance while the tab is in the background.
  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Stop the engine the moment the hero/runway scrolls fully out of view,
  // and don't let auto-advance start a new one while it's off-screen —
  // nothing should be revving behind the visitor's back further down the page.
  useEffect(() => {
    const el = document.getElementById("runway");
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
        if (!entry.isIntersecting) stopEngineAudio();
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Self-advance through the runway. Off for reduced-motion (an
  // auto-moving carousel is exactly what that preference opts out of);
  // otherwise pausable (hover/touch, see setAutoplayPaused) and paused
  // while details are open or the tab isn't visible. Re-arms on every
  // change so each car gets the full dwell time, however it arrived.
  const autoplayOn = !reducedMotion && !autoplayPaused && !detailsId && !pageHidden;
  useEffect(() => {
    if (!autoplayOn || list.length < 2) return;
    const nextIndex = activeIndex < list.length - 1 ? activeIndex + 1 : 0;
    const timer = window.setTimeout(() => {
      setDirection(1);
      stopEngineAudio();
      setActiveId(list[nextIndex].id);
    }, AUTOPLAY_DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [autoplayOn, list, activeIndex]);

  const goTo = useCallback(
    (id: string) => {
      const current = activeId;
      if (current === id) return;
      const from = list.findIndex((v) => v.id === current);
      const to = list.findIndex((v) => v.id === id);
      setDirection(to >= from ? 1 : -1);
      stopEngineAudio();
      setActiveId(id);
    },
    [list, activeId],
  );

  const next = useCallback(() => {
    if (activeIndex < list.length - 1) goTo(list[activeIndex + 1].id);
  }, [goTo, list, activeIndex]);

  const prev = useCallback(() => {
    if (activeIndex > 0) goTo(list[activeIndex - 1].id);
  }, [goTo, list, activeIndex]);

  const setFilter = useCallback(
    (f: CategoryFilter) => {
      const nextList = f === "all" ? vehicles : vehicles.filter((v) => v.category === f);
      setFilterState(f);
      setDirection(1);
      if (!nextList.some((v) => v.id === activeId)) {
        stopEngineAudio();
        setActiveId(nextList[0].id);
      }
    },
    [activeId],
  );

  const showOnRunway = useCallback(
    (id: string) => {
      const vehicle = vehicles.find((v) => v.id === id);
      if (!vehicle) return;
      if (filter !== "all" && vehicle.category !== filter) setFilterState("all");
      if (activeId !== id) {
        stopEngineAudio();
        setActiveId(id);
      }
      document.getElementById("runway")?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [filter, activeId],
  );

  const value = useMemo<ShowroomState>(
    () => ({
      filter,
      list,
      activeIndex,
      active,
      direction,
      detailsId,
      setFilter,
      select: goTo,
      next,
      prev,
      openDetails: (id) => setDetailsId(id),
      closeDetails: () => setDetailsId(null),
      showOnRunway,
      setAutoplayPaused,
    }),
    [filter, list, activeIndex, active, direction, detailsId, setFilter, goTo, next, prev, showOnRunway],
  );

  return <ShowroomContext.Provider value={value}>{children}</ShowroomContext.Provider>;
}

export function useRunway(): ShowroomState {
  const ctx = useContext(ShowroomContext);
  if (!ctx) throw new Error("useRunway must be used inside <ShowroomProvider>");
  return ctx;
}
