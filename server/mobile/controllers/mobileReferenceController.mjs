/**
 * Mobile App API: Country, State, City & Batch HTTP controller.
 */
export function createMobileReferenceController({ referenceService, sendJson }) {
  return {
    countries(request, response, url) {
      return sendJson(response, 200, referenceService.getCountries({
        search: url?.searchParams?.get("search") ?? "",
        limit: url?.searchParams?.get("limit") ?? "300",
        offset: url?.searchParams?.get("offset") ?? "0",
      }));
    },
    states(request, response, url) {
      return sendJson(response, 200, referenceService.getStates({
        country: url?.searchParams?.get("country") ?? "IN",
        search: url?.searchParams?.get("search") ?? "",
        limit: url?.searchParams?.get("limit") ?? "100",
        offset: url?.searchParams?.get("offset") ?? "0",
      }));
    },
    cities(request, response, url) {
      return sendJson(response, 200, referenceService.getCities({
        state: url?.searchParams?.get("state") ?? "",
        country: url?.searchParams?.get("country") ?? "IN",
        search: url?.searchParams?.get("search") ?? "",
        limit: url?.searchParams?.get("limit") ?? "100",
        offset: url?.searchParams?.get("offset") ?? "0",
      }));
    },
    batches(_request, response) {
      return sendJson(response, 200, referenceService.getBatches());
    },
  };
}
