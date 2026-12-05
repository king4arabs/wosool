export const requiredOpenApiOperations = {
  '/api/health': 'getHealth',
  '/api/ready': 'getReadiness',
  '/api/v1/founders': 'listFounders',
  '/api/v1/founders/discover/cards': 'discoverFounders',
  '/api/v1/founders/{slug}': 'getFounder',
  '/api/v1/companies': 'listCompanies',
  '/api/v1/companies/{slug}': 'getCompany',
  '/api/v1/news': 'listNews',
  '/api/v1/news/{slug}': 'getNews',
  '/api/v1/startup-directory': 'listStartups',
}

export async function assertHostingOpenApiResponse(response) {
  const mediaType = (response.headers.get('content-type') || '')
    .split(';', 1)[0]
    .trim()
    .toLowerCase()
  if (mediaType !== 'application/json') {
    throw new Error('/api/openapi.json did not return JSON')
  }

  const contract = await response.json()
  if (contract?.openapi !== '3.1.0' || contract?.info?.version !== '1.9.0') {
    throw new Error('/api/openapi.json did not return OpenAPI 3.1.0 contract 1.9.0')
  }
  for (const [path, operationId] of Object.entries(requiredOpenApiOperations)) {
    if (contract?.paths?.[path]?.get?.operationId !== operationId) {
      throw new Error(`/api/openapi.json is missing ${operationId} at ${path}`)
    }
  }
}
