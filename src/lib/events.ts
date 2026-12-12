/**
 * Fired to prefill the contact form. The detail is either a service title
 * (from the service panel) or { service, message } (from Build yours).
 */
export const SELECT_SERVICE_EVENT = "aurevia:select-service";

export type SelectServiceDetail = string | { service: string; message?: string };

/** Fired once the intro loader has finished, so the hero can play its intro. */
export const LOADED_EVENT = "aurevia:loaded";
