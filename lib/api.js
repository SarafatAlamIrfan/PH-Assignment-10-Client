// Client side API helper.
// Requests go to /server/... which Next rewrites to the Express server,
// so the httpOnly JWT cookie stays on our own domain.

export async function getToken() {
  const res = await fetch("/server/jwt", { method: "POST", credentials: "include" });
  return res.ok;
}

export async function removeToken() {
  await fetch("/server/logout", { method: "POST", credentials: "include" });
}

// fetch with the JWT cookie - if the token is missing or expired,
// ask for a new one and try once more
export async function api(path, { method = "GET", body, ...options } = {}) {
  const config = {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  };
  if (body !== undefined) config.body = JSON.stringify(body);

  let res = await fetch(`/server${path}`, config);
  if (res.status === 401) {
    const refreshed = await getToken();
    if (refreshed) res = await fetch(`/server${path}`, config);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || "Something went wrong. Please try again.");
    error.status = res.status;
    error.code = data.code;
    throw error;
  }
  return data;
}
