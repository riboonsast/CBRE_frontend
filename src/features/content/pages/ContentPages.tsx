import { ContentPage } from "../../../components/shared/ContentPage";

export function AnnouncementsPage() {
  return (
    <ContentPage
      eyebrow="News"
      title="Announcements"
      description="Published announcements are available from the API; the listing UI is not implemented yet."
    />
  );
}

export function ServicesPage() {
  return (
    <ContentPage
      eyebrow="What we do"
      title="Services"
      description="Explore commercial property services and request a consultation."
    />
  );
}

export function FAQPage() {
  return (
    <ContentPage
      eyebrow="Help"
      title="Frequently asked questions"
      description="FAQ content management is modeled in the backend; the public FAQ experience is not implemented yet."
    />
  );
}

export function ArticlesPage() {
  return (
    <ContentPage
      eyebrow="Insights"
      title="Real estate column"
      description="Browse categorized commercial real estate articles."
    />
  );
}

export function ProjectExamplesPage() {
  return (
    <ContentPage
      eyebrow="Our work"
      title="Project examples"
      description="Explore examples of previously handled properties."
    />
  );
}

export function FeaturesPage() {
  return (
    <ContentPage
      eyebrow="Platform"
      title="Member features"
      description="Discover tools for searching, saving, and comparing commercial properties."
    />
  );
}
