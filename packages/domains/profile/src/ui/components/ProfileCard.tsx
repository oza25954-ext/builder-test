"use client";

import {
  Avatar,
  Box,
  Typography,
  Card,
  CardContent,
} from "@pegasus/design-system";
import type { UserProfile } from "../../core/models/UserProfile";

type ProfileCardProps = {
  profile: UserProfile;
};

export const ProfileCard = ({ profile }: ProfileCardProps) => {
  const initials =
    `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();

  return (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            src={profile.avatar}
            sx={{ width: 64, height: 64, bgcolor: "primary.main" }}
          >
            {!profile.avatar && initials}
          </Avatar>
          <Box>
            <Typography variant="h6" component="h3">
              {profile.firstName} {profile.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {profile.email}
            </Typography>
            {profile.phone && (
              <Typography variant="body2" color="text.secondary">
                {profile.phone}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
