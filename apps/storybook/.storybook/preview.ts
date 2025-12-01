import type { Preview } from "@storybook/nextjs-vite";
import { withThemeFromJSXProvider } from "@storybook/addon-themes";
import { PegasusThemeProvider } from "@pegasus/design-system";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    withThemeFromJSXProvider({
      defaultTheme: "light",
      Provider: PegasusThemeProvider,
    }),
  ],
};

export default preview;
