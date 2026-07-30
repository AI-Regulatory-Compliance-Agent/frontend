/**
 * formatApiError — turn any backend/axios error into a readable sentence.
 *
 * FastAPI returns validation errors as `detail: [{loc, msg, ...}]` (an
 * array of objects). Naively rendering or JSON.stringify-ing that array
 * shows users a wall of "weird characters" like
 *   [{"type":"string_too_short","loc":["body","business_description"],...}]
 * This normalises every shape (string / Pydantic array / network error)
 * into a friendly, field-labelled message.
 */

// Map backend field names → human labels for validation messages.
const FIELD_LABELS = {
  target_company_name: 'Company name',
  business_description: 'Business description',
  industry: 'Industry',
  business_type: 'Business type',
  data_types: 'Data types',
  user_regions: 'User regions',
  email: 'Email',
  password: 'Password',
};

function labelFor(loc) {
  if (!Array.isArray(loc) || loc.length === 0) return '';
  const field = loc[loc.length - 1];
  return FIELD_LABELS[field] || '';
}

export function formatApiError(err, fallback = 'Something went wrong. Please try again.') {
  const detail = err?.response?.data?.detail;

  // Already a plain string (most 4xx from our own handlers)
  if (typeof detail === 'string') return detail;

  // Pydantic validation errors: array of {loc, msg}
  if (Array.isArray(detail)) {
    const parts = detail
      .map((d) => {
        const msg = (d && d.msg) ? String(d.msg) : '';
        if (!msg) return '';
        const label = labelFor(d && d.loc);
        return label ? `${label}: ${msg}` : msg;
      })
      .filter(Boolean);
    if (parts.length) return parts.join('. ');
  }

  // Some object we don't recognise
  if (detail && typeof detail === 'object' && detail.msg) return String(detail.msg);

  // Network / no response
  if (err?.message === 'Network Error') {
    return 'Could not reach the server. Please check your connection and try again.';
  }
  if (err?.message) return err.message;

  return fallback;
}
