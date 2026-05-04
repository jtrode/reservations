/**
 * Pure domain: no Next.js, React, or I/O. Safe to call from route handlers
 * or a future standalone API.
 */
export type HealthPayload = {
  ok: true;
  service: "reservations";
  version: string;
};

export function getHealthPayload(version = "0.1.0"): HealthPayload {
  return { ok: true, service: "reservations", version };
}
