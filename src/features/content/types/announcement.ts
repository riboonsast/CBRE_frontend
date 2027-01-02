export interface Announcement {
  id: string;
  title: string;
  category: "PRESS_RELEASE" | "MEDIA_COVERAGE" | "NOTICE";
  source_name: string | null;
  external_url: string | null;
  published_at: string;
}
