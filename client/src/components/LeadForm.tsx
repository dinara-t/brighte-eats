import {
  useState,
  type SubmitEvent,
} from "react";
import {
  ApiError,
  createLead,
} from "../api/leads";
import {
  SERVICE_LABELS,
  SERVICE_TYPES,
  type CreateLeadInput,
  type Lead,
  type LeadFieldErrors,
  type ServiceType,
} from "../types/lead";

interface LeadFormProps {
  onLeadCreated: (lead: Lead) => void;
}

const initialValues: CreateLeadInput = {
  name: "",
  email: "",
  mobile: "",
  postcode: "",
  services: [],
};

const validateForm = (
  values: CreateLeadInput,
): LeadFieldErrors => {
  const errors: LeadFieldErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  } else if (values.name.trim().length > 100) {
    errors.name = "Name must be 100 characters or fewer";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      values.email.trim(),
    )
  ) {
    errors.email = "Enter a valid email address";
  }

  const mobile = values.mobile.trim();
  const mobileDigits = mobile.replace(/\D/g, "");
  const hasValidMobileCharacters =
    /^\+?[\d\s()-]+$/.test(mobile);

  if (!mobile) {
    errors.mobile = "Mobile is required";
  } else if (
    !hasValidMobileCharacters ||
    mobileDigits.length < 8 ||
    mobileDigits.length > 15
  ) {
    errors.mobile = "Enter a valid mobile number";
  }

  if (!values.postcode.trim()) {
    errors.postcode = "Postcode is required";
  } else if (!/^\d{4}$/.test(values.postcode.trim())) {
    errors.postcode =
      "Postcode must contain exactly 4 digits";
  }

  if (values.services.length === 0) {
    errors.services = "Select at least one service";
  }

  return errors;
};

export const LeadForm = ({
  onLeadCreated,
}: LeadFormProps) => {
  const [values, setValues] =
    useState<CreateLeadInput>(initialValues);

  const [fieldErrors, setFieldErrors] =
    useState<LeadFieldErrors>({});

  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const updateField = (
    field: keyof Omit<CreateLeadInput, "services">,
    value: string,
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setFieldErrors((current) => ({
      ...current,
      [field]: undefined,
    }));

    setSubmitError("");
    setSuccessMessage("");
  };

  const updateService = (
    service: ServiceType,
    checked: boolean,
  ) => {
    setValues((current) => ({
      ...current,
      services: checked
        ? [...current.services, service]
        : current.services.filter(
          (selected) => selected !== service,
        ),
    }));

    setFieldErrors((current) => ({
      ...current,
      services: undefined,
    }));

    setSubmitError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (
    event: SubmitEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setSuccessMessage("");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSuccessMessage("");

    try {
      const savedLead = await createLead({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        mobile: values.mobile.trim(),
        postcode: values.postcode.trim(),
      });

      onLeadCreated(savedLead);
      setValues(initialValues);
      setFieldErrors({});
      setSuccessMessage(
        "Your interest has been registered successfully.",
      );
    } catch (error) {
      if (error instanceof ApiError) {
        setSubmitError(error.message);

        if (error.fieldErrors) {
          setFieldErrors(error.fieldErrors);
        }
      } else {
        setSubmitError(
          "An unexpected error occurred. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <p className="eyebrow">Expression of interest</p>
        <h2>Register for Brighte Eats</h2>
        <p>
          Tell us which services you are interested in.
        </p>
      </div>

      <form
        className="lead-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(event) =>
              updateField("name", event.target.value)
            }
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={
              fieldErrors.name ? "name-error" : undefined
            }
          />

          {fieldErrors.name && (
            <p className="field-error" id="name-error">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email
                ? "email-error"
                : undefined
            }
          />

          {fieldErrors.email && (
            <p className="field-error" id="email-error">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="mobile">Mobile</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.mobile}
            onChange={(event) =>
              updateField("mobile", event.target.value)
            }
            aria-invalid={Boolean(fieldErrors.mobile)}
            aria-describedby={
              fieldErrors.mobile
                ? "mobile-error"
                : undefined
            }
          />

          {fieldErrors.mobile && (
            <p className="field-error" id="mobile-error">
              {fieldErrors.mobile}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="postcode">Postcode</label>
          <input
            id="postcode"
            name="postcode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={4}
            value={values.postcode}
            onChange={(event) =>
              updateField("postcode", event.target.value)
            }
            aria-invalid={Boolean(fieldErrors.postcode)}
            aria-describedby={
              fieldErrors.postcode
                ? "postcode-error"
                : undefined
            }
          />

          {fieldErrors.postcode && (
            <p
              className="field-error"
              id="postcode-error"
            >
              {fieldErrors.postcode}
            </p>
          )}
        </div>

        <fieldset className="services-fieldset">
          <legend>Services</legend>

          <div className="service-options">
            {SERVICE_TYPES.map((service) => (
              <label
                className="service-option"
                key={service}
              >
                <input
                  type="checkbox"
                  name="services"
                  value={service}
                  checked={values.services.includes(service)}
                  onChange={(event) =>
                    updateService(
                      service,
                      event.target.checked,
                    )
                  }
                />

                <span>{SERVICE_LABELS[service]}</span>
              </label>
            ))}
          </div>

          {fieldErrors.services && (
            <p className="field-error">
              {fieldErrors.services}
            </p>
          )}
        </fieldset>

        {submitError && (
          <div className="message error-message" role="alert">
            {submitError}
          </div>
        )}

        {successMessage && (
          <div
            className="message success-message"
            role="status"
          >
            {successMessage}
          </div>
        )}

        <button
          className="primary-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? "Submitting..."
            : "Register interest"}
        </button>
      </form>
    </section>
  );
};