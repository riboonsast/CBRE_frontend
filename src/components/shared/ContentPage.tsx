type ContentPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ContentPage({ eyebrow, title, description }: ContentPageProps) {
  return (
    <main className="content-page page-container">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      <div className="notice-panel" role="status">
        <strong>Feature scaffold</strong>
        <p>
          This page is part of the application structure. Its data and interactions
          will be added in the corresponding feature implementation.
        </p>
      </div>
    </main>
  );
}
