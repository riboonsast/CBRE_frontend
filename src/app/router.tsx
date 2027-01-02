import { createBrowserRouter } from "react-router-dom";
import { SiteLayout } from "../components/layout/SiteLayout";
import {
  ComparisonsPage,
  FavoritesPage,
  LoginPage,
  MyPage,
  RegistrationPage,
  SavedSearchesPage,
} from "../features/accounts/pages/AccountPages";
import {
  AnnouncementsPage,
  ArticlesPage,
  FAQPage,
  FeaturesPage,
  ProjectExamplesPage,
  ServicesPage,
} from "../features/content/pages/ContentPages";
import { HomePage } from "../features/home/pages/HomePage";
import { InquiryPage } from "../features/inquiries/pages/InquiryPage";
import { PropertySearchPage } from "../features/properties/pages/PropertySearchPage";
import { PropertyDetailPage } from "../features/properties/pages/PropertyDetailPage";
import { NotFoundPage } from "../features/errors/pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "properties", element: <PropertySearchPage /> },
      {
        path: "properties/:slug",
        element: <PropertyDetailPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegistrationPage />,
      },
      {
        path: "my-page",
        element: <MyPage />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
      {
        path: "saved-searches",
        element: <SavedSearchesPage />,
      },
      {
        path: "comparisons",
        element: <ComparisonsPage />,
      },
      {
        path: "inquiries/new",
        element: <InquiryPage />,
      },
      {
        path: "announcements",
        element: <AnnouncementsPage />,
      },
      {
        path: "services",
        element: <ServicesPage />,
      },
      {
        path: "faq",
        element: <FAQPage />,
      },
      {
        path: "articles",
        element: <ArticlesPage />,
      },
      {
        path: "projects",
        element: <ProjectExamplesPage />,
      },
      {
        path: "features",
        element: <FeaturesPage />,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
