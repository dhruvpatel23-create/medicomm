/**
 * Mobile App API: Country, State, City & Batch HTTP controller.
 */
export function createMobileReferenceController({ referenceService, parseRequestBody, sendJson }) {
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
    async addCountry(request, response) {
      const payload = await parseRequestBody(request);
      const result = await referenceService.addCountry(payload ?? {});
      return sendJson(response, result.created ? 201 : 200, result);
    },
    async addState(request, response) {
      const payload = await parseRequestBody(request);
      const result = await referenceService.addState({
        countryCode: payload?.countryCode ?? payload?.country ?? "IN",
        name: payload?.name,
      });
      return sendJson(response, result.created ? 201 : 200, result);
    },
    async addCity(request, response) {
      const payload = await parseRequestBody(request);
      const result = await referenceService.addCity({
        countryCode: payload?.countryCode ?? payload?.country ?? "IN",
        state: payload?.state,
        name: payload?.name,
      });
      return sendJson(response, result.created ? 201 : 200, result);
    },
  };
}
