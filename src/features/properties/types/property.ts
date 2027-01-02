export interface PropertySummary {
  id: string;
  slug: string;
  name: string;
  property_type: string;
  region: string;
  address: string;
  building_area_m2: string | null;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
