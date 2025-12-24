import { Tabs as MUITabs, type TabsProps as MUITabsProps } from "@mui/material";

export type TabsProps = MUITabsProps;

export const Tabs = (props: TabsProps) => {
  return <MUITabs {...props} />;
};
