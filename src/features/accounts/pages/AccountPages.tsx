import { ContentPage } from "../../../components/shared/ContentPage";

export function LoginPage() {
  return (
    <ContentPage
      eyebrow="Member access"
      title="Log in"
      description="Member authentication will be connected to the backend in a follow-up feature."
    />
  );
}

export function RegistrationPage() {
  return (
    <ContentPage
      eyebrow="Membership"
      title="Create an account"
      description="Registration forms and account verification are not implemented yet."
    />
  );
}

export function MyPage() {
  return (
    <ContentPage
      eyebrow="Member area"
      title="My Page"
      description="Your saved properties, searches, comparisons, bookmarks, and recent views will appear here after authentication is implemented."
    />
  );
}

export function FavoritesPage() {
  return (
    <ContentPage
      eyebrow="Member tools"
      title="Favorite properties"
      description="Sign-in and saved-property workflows are not implemented yet."
    />
  );
}

export function SavedSearchesPage() {
  return (
    <ContentPage
      eyebrow="Member tools"
      title="Saved searches"
      description="Saved search management will be added with the member API."
    />
  );
}

export function ComparisonsPage() {
  return (
    <ContentPage
      eyebrow="Member tools"
      title="Property comparisons"
      description="Property comparison workflows will be added with the member API."
    />
  );
}
