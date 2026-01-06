import { useTranslations } from "next-intl";
import React from "react";

import { LogoutButtonContainer } from "./UserMenu.styled";
import { LogoutButton } from "./UserMenu.styled";

export const UserMenuLogout = ({
  handleClose,
}: {
  handleClose: () => void;
}) => {
  const commonT = useTranslations("common");

  return (
    <LogoutButtonContainer>
      <LogoutButton fullWidth onClick={handleClose}>
        {commonT("header.logout")}
      </LogoutButton>
    </LogoutButtonContainer>
  );
};
