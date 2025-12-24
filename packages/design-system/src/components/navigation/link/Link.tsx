import { Link as MUILink, type LinkProps as MUILinkProps } from "@mui/material";

export type LinkProps = MUILinkProps;

export const Link = (props: LinkProps) => {
  return <MUILink {...props} />;
};
