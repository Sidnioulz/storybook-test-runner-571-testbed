import { getJestConfig } from '@storybook/test-runner';
import { createRequire } from 'module';
import path from 'path';

// The default Jest configuration comes from @storybook/test-runner
const testRunnerConfig = getJestConfig();

const require = createRequire(import.meta.url);
const TEST_RUNNER_PATH = path.dirname(require.resolve('@storybook/test-runner/package.json'));

/**
 * @type {import('@jest/types').Config.InitialOptions}
 */
export default {
  ...testRunnerConfig,
  verbose: true,
  testTimeout: 30000,
  transform: {
    '^.+\\.(story|stories)\\.[jt]sx?$': require.resolve(
      `${TEST_RUNNER_PATH}/playwright/transform.js`
    ),
    '^.+\\.[jt]sx?$': path.dirname(require.resolve('@swc/jest')),
  },
  /** Add your own overrides below, and make sure
   *  to merge testRunnerConfig properties with your own
   * @see https://jestjs.io/docs/configuration
   */
};
