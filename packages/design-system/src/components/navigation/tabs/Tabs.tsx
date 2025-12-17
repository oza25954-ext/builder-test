import { Tabs as MUITabs, TabsProps as MUITabsProps } from "@mui/material";

export type TabsProps = MUITabsProps;

export const Tabs = (props: TabsProps) => {
  return <MUITabs {...props} />;
};
