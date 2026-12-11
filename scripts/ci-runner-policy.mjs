export const PLAYWRIGHT_RUNNER = "ubuntu-24.04"

export function frontendRunner(workflow) {
  if (typeof workflow !== "string") return null

  const lines = workflow.split(/\r?\n/)
  const frontendStart = lines.findIndex(line => /^  frontend:\s*(?:#.*)?$/.test(line))
  if (frontendStart === -1) return null

  for (const line of lines.slice(frontendStart + 1)) {
    if (/^  [A-Za-z0-9_-]+:\s*(?:#.*)?$/.test(line)) return null
    if (!line.startsWith("    runs-on:")) continue

    const value = line.slice(line.indexOf(":") + 1).split("#", 1)[0].trim()
    return value || null
  }

  return null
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
