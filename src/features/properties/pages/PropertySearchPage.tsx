import { useSearchParams } from "react-router-dom";
import { ContentPage } from "../../../components/shared/ContentPage";

export function PropertySearchPage() {
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("q");

  return (
    <ContentPage
      eyebrow="Property search"
      title="Find a commercial property"
      description={
        keyword
          ? `Search results for “${keyword}” will appear here when the listing interface is connected to the API.`
          : "Filter published office, warehouse, and retail listings by location, area, rent, and features."
      }
    />
  );
}
