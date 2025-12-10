import { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react";
import { PegasusThemeProvider } from "./providers/PegasusThemeProvider";

/**
 * Custom render function that includes theme provider
 * Use this instead of the default render from @testing-library/react
 */
const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) => {
  return render(ui, {
    wrapper: ({ children }) => (
      <PegasusThemeProvider>{children}</PegasusThemeProvider>
    ),
    ...options,
  });
};

export * from "@testing-library/react";
export { customRender as render };
