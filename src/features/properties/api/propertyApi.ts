import { apiGet } from "../../../lib/api/client";
import type { PaginatedResponse, PropertySummary } from "../types/property";

export function getProperties(): Promise<PaginatedResponse<PropertySummary>> {
  return apiGet<PaginatedResponse<PropertySummary>>("/properties/");
}

export function getProperty(slug: string): Promise<PropertySummary> {
  return apiGet<PropertySummary>(`/properties/${encodeURIComponent(slug)}/`);
}
