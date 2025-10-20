
// import type { TestRunnerConfig } from '@storybook/test-runner';
// import { waitForPageReady } from '@storybook/test-runner';
// import {  expect } from '@playwright/test';
// import { toMatchImageSnapshot } from 'jest-image-snapshot';

// console.log('test-runner.ts loaded');

// const config: TestRunnerConfig = {
//   setup() {
//     expect.extend({ toMatchImageSnapshot });
//   },
//   async postVisit(page, context) {
//     const elementHandler = await page.$('#storybook-root');
//     const innerHTML = await elementHandler!.innerHTML();
//     expect(innerHTML).toMatchSnapshot();
//   },
// };
// export default config;