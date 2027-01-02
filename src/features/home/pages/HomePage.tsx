import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

const destinations = [
  {
    title: "Search properties",
    description: "Browse office, warehouse, and retail listings.",
    to: "/properties",
    number: "01",
  },
  {
    title: "Member features",
    description: "Save properties and manage your searches.",
    to: "/features",
    number: "02",
  },
  {
    title: "Real estate insights",
    description: "Read articles about commercial property.",
    to: "/articles",
    number: "03",
  },
];

export function HomePage() {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = keyword.trim();
    navigate(query ? `/properties?q=${encodeURIComponent(query)}` : "/properties");
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-content page-container">
          <p className="eyebrow eyebrow-light">Find your next commercial space</p>
          <h1>
            The right place
            <br />
            for what comes next.
          </h1>
          <p className="hero-description">
            Explore commercial properties and resources for your next move.
          </p>
          <form className="search-form" onSubmit={handleSearch} role="search">
            <label className="visually-hidden" htmlFor="property-keyword">
              Search by property name or location
            </label>
            <input
              id="property-keyword"
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Property name or location"
              type="search"
              value={keyword}
            />
            <button className="button" type="submit">
              Search properties
            </button>
          </form>
          <div className="hero-shortcuts" aria-label="Popular property searches">
            <span>Explore:</span>
            <Link to="/properties?type=OFFICE">Offices</Link>
            <Link to="/properties?type=WAREHOUSE">Warehouses</Link>
            <Link to="/properties?type=STORE">Retail</Link>
          </div>
        </div>
      </section>

      <section className="section page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Start exploring</p>
            <h2>Commercial property, made clearer.</h2>
          </div>
          <Link className="text-link" to="/services">
            Discover our services <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="destination-grid">
          {destinations.map((destination) => (
            <Link className="destination-card" key={destination.to} to={destination.to}>
              <span className="card-number">{destination.number}</span>
              <h3>{destination.title}</h3>
              <p>{destination.description}</p>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="callout-band">
        <div className="page-container callout-inner">
          <div>
            <p className="eyebrow eyebrow-light">Need a hand?</p>
            <h2>Talk through your property requirements.</h2>
            <p>Our consultation request form will be available here.</p>
          </div>
          <Link className="button button-light" to="/inquiries/new">
            Request a consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
