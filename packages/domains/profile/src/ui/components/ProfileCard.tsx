import type { UserProfile } from "../../models/UserProfile";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
} from "@pegasus/design-system";

type ProfileCardProps = {
  profile: UserProfile;
};

export const ProfileCard = ({ profile }: ProfileCardProps) => {
  const initials =
    `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();

  return (
    <Card>
      <CardContent>
        <Box alignItems="center" display="flex" gap={2}>
          <Avatar
            src={profile.avatar}
            sx={{ bgcolor: "primary.main", height: 64, width: 64 }}
          >
            {!profile.avatar ? initials : null}
          </Avatar>
          <Box>
            <Typography component="h3" variant="h6">
              {profile.firstName} {profile.lastName}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {profile.email}
            </Typography>
            {profile.phone ? (
              <Typography color="text.secondary" variant="body2">
                {profile.phone}
              </Typography>
            ) : null}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
