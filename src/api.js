export async function api(path, options) {
  const res = await fetch(path, options);
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.details = data?.errors; // field-level errors from the backend
    throw err;
  }
  return data;
}