/** CI uses Playwright's installed browser on every OS. A local override is opt-in. */
export function browserExecutable(engine: string, env: NodeJS.ProcessEnv = process.env): {executablePath?: string} {
  return engine === 'chromium' && env.CHROMIUM_PATH ? {executablePath: env.CHROMIUM_PATH} : {};
}
