import { Tab as MUITab, TabProps as MUITabProps } from "@mui/material";

export type TabProps = MUITabProps;

export const Tab = (props: TabProps) => {
  return <MUITab {...props} />;
};
