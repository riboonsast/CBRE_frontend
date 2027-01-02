import { apiGet } from "../../../lib/api/client";
import type { Announcement } from "../types/announcement";
import type { PaginatedResponse } from "../../properties/types/property";

export function getAnnouncements(): Promise<PaginatedResponse<Announcement>> {
  return apiGet<PaginatedResponse<Announcement>>("/announcements/");
}
