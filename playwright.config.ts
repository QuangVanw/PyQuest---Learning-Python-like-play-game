import { defineConfig } from "@playwright/test";
const production = process.env.PYQUEST_TEST_PRODUCTION === "1";
export default defineConfig({
  testDir:"tests/e2e",timeout:90000,
  use:{baseURL:"http://localhost:3100",headless:true},
  webServer:{
    command:production?"npm run start -- --port 3100":"npm run dev -- --port 3100",
    url:"http://localhost:3100",reuseExistingServer:!production&&!process.env.CI,timeout:90000,
  },
});