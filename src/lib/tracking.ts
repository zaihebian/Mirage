export type TrackingStatus = "Confirmed" | "Preparing" | "Shipped" | "Delivered";

export const TRACKING_STEPS: { status: TrackingStatus; afterMs: number; detail: string }[] = [
  { status: "Confirmed", afterMs: 0, detail: "Your order has been confirmed by our private client team." },
  { status: "Preparing", afterMs: 60_000, detail: "White-glove specialists are preparing your items for transit." },
  { status: "Shipped", afterMs: 5 * 60_000, detail: "Your order is en route under dedicated escort." },
  { status: "Delivered", afterMs: 15 * 60_000, detail: "Delivered. Signature accepted by your house manager." },
];

/** Index of the current tracking step, derived purely from the order timestamp. */
export function currentStepIndex(createdAt: number, now: number = Date.now()): number {
  const elapsed = now - createdAt;
  let idx = 0;
  for (let i = 0; i < TRACKING_STEPS.length; i++) {
    if (elapsed >= TRACKING_STEPS[i].afterMs) idx = i;
  }
  return idx;
}

export function currentStatus(createdAt: number, now: number = Date.now()): TrackingStatus {
  return TRACKING_STEPS[currentStepIndex(createdAt, now)].status;
}

export function stepTimestamp(createdAt: number, stepIndex: number): number {
  return createdAt + TRACKING_STEPS[stepIndex].afterMs;
}

/** Fictional estimated delivery date, a few days out for show. */
export function estimatedDelivery(createdAt: number): Date {
  return new Date(createdAt + 3 * 24 * 60 * 60 * 1000);
}
