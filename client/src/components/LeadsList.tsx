import type {
  Lead,
  ServiceType,
} from "../types/lead";

interface LeadsListProps {
  leads: Lead[];
  isLoading: boolean;
  error: string;
  onRetry: () => void;
}

const serviceLabels: Record<ServiceType, string> = {
  delivery: "Delivery",
  "pick-up": "Pick-up",
  payment: "Payment",
};

const formatCreatedAt = (createdAt: string): string =>
  new Intl.DateTimeFormat("en-AU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(createdAt));

export const LeadsList = ({
  leads,
  isLoading,
  error,
  onRetry,
}: LeadsListProps) => (
  <section className="panel">
    <div className="panel-heading">
      <p className="eyebrow">Registered leads</p>
      <h2>Interested customers</h2>
      <p>
        {leads.length === 1
          ? "1 customer registered"
          : `${leads.length} customers registered`}
      </p>
    </div>

    {isLoading && (
      <div className="state-message" role="status">
        Loading leads...
      </div>
    )}

    {!isLoading && error && (
      <div className="state-message">
        <p className="field-error">{error}</p>

        <button
          className="secondary-button"
          type="button"
          onClick={onRetry}
        >
          Try again
        </button>
      </div>
    )}

    {!isLoading && !error && leads.length === 0 && (
      <div className="state-message">
        <p>No leads have been registered yet.</p>
        <p>The first submitted lead will appear here.</p>
      </div>
    )}

    {!isLoading && !error && leads.length > 0 && (
      <div className="lead-list">
        {leads.map((lead) => (
          <article className="lead-card" key={lead.id}>
            <div className="lead-card-heading">
              <div>
                <h3>{lead.name}</h3>
                <p>{lead.email}</p>
              </div>

              <span className="postcode">
                {lead.postcode}
              </span>
            </div>

            <p className="mobile">{lead.mobile}</p>

            <div
              className="service-tags"
              aria-label="Selected services"
            >
              {lead.services.map((service) => (
                <span className="service-tag" key={service}>
                  {serviceLabels[service]}
                </span>
              ))}
            </div>

            <p className="created-at">
              Registered {formatCreatedAt(lead.createdAt)}
            </p>
          </article>
        ))}
      </div>
    )}
  </section>
);