"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { EvidenceScreenshot } from "@/lib/case-evidence";
import { ArrowIcon } from "./icons";
import styles from "./evidence-carousel.module.css";

type MouseDrag = {
  pointerId: number;
  startX: number;
  startScroll: number;
  started: boolean;
};

export function EvidenceCarousel({
  label,
  screenshots,
}: {
  label: string;
  screenshots: readonly EvidenceScreenshot[];
}) {
  const trackId = useId();
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<MouseDrag | null>(null);
  const [active, setActive] = useState(0);
  const last = screenshots.length - 1;
  const hasMultiple = last > 0;

  function show(index: number) {
    const element = track.current;
    if (!element) return;

    const next = Math.max(0, Math.min(index, last));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({
      left: next * element.clientWidth,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    const targets: Record<string, number> = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last };
    if (!Object.hasOwn(targets, event.key)) return;

    event.preventDefault();
    show(targets[event.key]);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!hasMultiple || event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      started: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const distance = event.clientX - gesture.startX;
    const element = event.currentTarget;
    if (!gesture.started) {
      if (Math.abs(distance) < 6) return;
      gesture.started = true;
      element.dataset.dragging = "true";
      element.setPointerCapture(event.pointerId);
    }

    element.scrollLeft = gesture.startScroll - distance;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    drag.current = null;
    if (!gesture.started) return;

    const element = event.currentTarget;
    const distance = event.clientX - gesture.startX;
    const first = Math.round(gesture.startScroll / element.clientWidth);
    const nearest = Math.round(element.scrollLeft / element.clientWidth);
    delete element.dataset.dragging;
    if (cancelled || Math.abs(distance) < 32) {
      show(first);
    } else {
      show(nearest === first ? first - Math.sign(distance) : nearest);
    }
  }

  return (
    <div>
      <div
        ref={track}
        className={styles.track}
        id={trackId}
        role={hasMultiple ? "region" : undefined}
        aria-label={hasMultiple ? label : undefined}
        tabIndex={hasMultiple ? 0 : undefined}
        onKeyDown={hasMultiple ? handleKeys : undefined}
        onScroll={({ currentTarget }) => {
          if (currentTarget.clientWidth && !drag.current?.started) {
            setActive(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
          }
        }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={(event) => endDrag(event, true)}
        onLostPointerCapture={(event) => endDrag(event, true)}
        onPointerLeave={(event) => {
          if (!drag.current?.started) endDrag(event, true);
        }}
      >
        {screenshots.map(({ src, caption, alt, width, height }) => (
          <figure className={styles.slide} key={src}>
            <Image src={src} alt={alt} width={width} height={height} draggable={false} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>

      {hasMultiple && (
        <div className={styles.controls}>
          <button type="button" aria-label="Previous screenshot" aria-controls={trackId} aria-disabled={active === 0} onClick={() => show(active - 1)}>
            <ArrowIcon className={styles.previous} />
          </button>
          <span role="status">{active + 1} / {screenshots.length}</span>
          <button type="button" aria-label="Next screenshot" aria-controls={trackId} aria-disabled={active === last} onClick={() => show(active + 1)}>
            <ArrowIcon />
          </button>
        </div>
      )}
    </div>
  );
}
