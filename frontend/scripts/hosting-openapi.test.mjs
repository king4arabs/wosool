import assert from 'node:assert/strict'
import test from 'node:test'
import { assertHostingOpenApiResponse, requiredOpenApiOperations } from './hosting-openapi.mjs'

function validContract() {
  return {
    openapi: '3.1.0',
    info: { version: '1.9.0' },
    paths: Object.fromEntries(Object.entries(requiredOpenApiOperations).map(([path, operationId]) => [
      path,
      { get: { operationId } },
    ])),
  }
}

test('accepts the complete OpenAPI contract from the built frontend artifact', async () => {
  await assert.doesNotReject(() => assertHostingOpenApiResponse(Response.json(validContract())))
  await assert.doesNotReject(() => assertHostingOpenApiResponse(new Response(JSON.stringify(validContract()), {
    headers: { 'Content-Type': 'Application/JSON; charset=utf-8' },
  })))
})

test('rejects HTML, stale versions and a missing public operation', async () => {
  for (const contentType of ['text/html', 'application/jsonp', 'text/plain; note=application/json']) {
    await assert.rejects(
      () => assertHostingOpenApiResponse(new Response('{}', { headers: { 'Content-Type': contentType } })),
      /did not return JSON/,
    )
  }

  const stale = validContract()
  stale.info.version = '1.8.0'
  await assert.rejects(
    () => assertHostingOpenApiResponse(Response.json(stale)),
    /contract 1\.9\.0/,
  )

  const incomplete = validContract()
  delete incomplete.paths['/api/v1/startup-directory']
  await assert.rejects(
    () => assertHostingOpenApiResponse(Response.json(incomplete)),
    /missing listStartups/,
  )
})
