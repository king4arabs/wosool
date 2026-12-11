export const PLAYWRIGHT_RUNNER = "ubuntu-24.04"

export function frontendRunner(workflow) {
  if (typeof workflow !== "string") return null

  const frontendStart = workflow.search(/^  frontend:\s*$/m)
  if (frontendStart === -1) return null

  const remaining = workflow.slice(frontendStart + "  frontend:".length)
  const nextJob = remaining.search(/^  [A-Za-z0-9_-]+:\s*$/m)
  const frontendJob = nextJob === -1 ? remaining : remaining.slice(0, nextJob)
  const match = frontendJob.match(/^    runs-on:\s*([^#\r\n]+?)\s*$/m)

  return match?.[1] ?? null
}

export function assertPlaywrightRunnerPolicy(workflow) {
  const runner = frontendRunner(workflow)
  if (runner !== PLAYWRIGHT_RUNNER) {
    throw new Error(
      `CI frontend job must run on ${PLAYWRIGHT_RUNNER}; found ${runner ?? "no runner"}. ` +
        "The Playwright --with-deps gate is not verified on ubuntu-latest/26.04.",
    )
  }
}
