import { useEffect, useState } from "react";
import { ApiError, getLeads } from "./api/leads";
import { LeadForm } from "./components/LeadForm";
import { LeadsList } from "./components/LeadsList";
import type { Lead } from "./types/lead";
import "./App.css";

const getLoadErrorMessage = (error: unknown): string =>
  error instanceof ApiError
    ? error.message
    : "Unable to load leads.";

function App() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isCancelled = false;

    getLeads()
      .then((savedLeads) => {
        if (!isCancelled) {
          setLeads(savedLeads);
        }
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setLoadError(getLoadErrorMessage(error));
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const retryLoadLeads = async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const savedLeads = await getLeads();
      setLeads(savedLeads);
    } catch (error) {
      setLoadError(getLoadErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const handleLeadCreated = (lead: Lead) => {
    setLeads((current) => [lead, ...current]);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-content">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" focusable="false">
              <circle cx="10" cy="10" r="4" />
              <circle cx="22" cy="10" r="4" />
              <circle cx="16" cy="22" r="4" />

              <path d="M12.8 12.6 14.7 18" />
              <path d="M19.2 12.6 17.3 18" />
              <path d="M14 10h4" />
            </svg>
          </span>

          <div>
            <p className="brand-name">Brighte Eats</p>
            <p className="brand-description">
              Making everyday services more accessible.
            </p>
          </div>
        </div>
      </header>

      <main className="page-container">
        <section className="hero">
          <p className="eyebrow">New from Brighte</p>
          <h1>Services designed around your day</h1>
          <p>
            Register your interest in delivery, pick-up or
            payment services and help shape Brighte Eats.
          </p>
        </section>

        <div className="content-grid">
          <LeadForm onLeadCreated={handleLeadCreated} />

          <LeadsList
            leads={leads}
            isLoading={isLoading}
            error={loadError}
            onRetry={() => void retryLoadLeads()}
          />
        </div>
      </main>
    </>
  );
}

export default App;