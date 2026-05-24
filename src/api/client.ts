let getAccessToken: () => string | null = () => null;

export function registerTokenGetter(fn: () => string | null) {
  getAccessToken = fn;
}

export async function apiFetch(
  input: string,
  init?: RequestInit,
): Promise<Response> {
  const headers = new Headers(init?.headers);
  const token = getAccessToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  return fetch(input, { ...init, headers });
}
