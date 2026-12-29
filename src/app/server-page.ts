import { redirectDocument, type Location, type LoaderFunctionArgs } from "react-router";

/**
 * Loader of the catch-all route. A path the app has no page for may still be a page of the same site (a proxy in front
 * of the cabinet serves it), so moving there inside the app asks the server for it. The app is opened at such a path
 * only when the server had nothing else to give: then it's a real 404.
 */
export function serverPageLoader(pending: () => Location | undefined) {
  return ({ request }: LoaderFunctionArgs): Response | null => {
    const { pathname, search } = new URL(request.url);
    // the address bar changes after the loaders run: already there means loaded from the server
    if (pathname === window.location.pathname) return null;
    // request.url never carries the hash
    return redirectDocument(pathname + search + (pending()?.hash ?? ""));
  };
}
