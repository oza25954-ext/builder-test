// @ts-expect-error - Version mismatch: manager-api types missing in v8 install for v10 core
import { addons } from "@storybook/manager-api";
import pegasusTheme from "./pegasusTheme";

addons.setConfig({
  theme: pegasusTheme,
});
