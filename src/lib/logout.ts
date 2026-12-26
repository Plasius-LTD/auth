import { useAuthorizedFetch } from "./authorizedFetch.js";

export function useLogout() {
  const authorizedFetch = useAuthorizedFetch();
  return async function logout() {
    try {
      await authorizedFetch(`/oauth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Preserve navigation while keeping private response and exception data out of logs.
    } finally {
      window.location.href = "/";
    }
  };
}
