import { useParams } from "react-router-dom";
import { ContentPage } from "../../../components/shared/ContentPage";

export function PropertyDetailPage() {
  const { slug } = useParams();

  return (
    <ContentPage
      eyebrow="Property details"
      title="Property information"
      description={`Property “${slug ?? ""}” details will be loaded from the public property API.`}
    />
  );
}
