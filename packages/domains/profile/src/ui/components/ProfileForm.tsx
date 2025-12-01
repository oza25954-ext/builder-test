"use client";

import {
  Box,
  Typography,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  PageContainer,
} from "@pegasus/design-system";
import type { ProfileSettings as ProfileSettingsType } from "../../core/models/UserProfile";

type ProfileFormProps = {
  settings: ProfileSettingsType;
  onSettingsChange?: (settings: ProfileSettingsType) => void;
};

export const ProfileForm = ({
  settings,
  onSettingsChange,
}: ProfileFormProps) => {
  const handleNotificationChange = (
    key: keyof ProfileSettingsType["notifications"],
    value: boolean,
  ) => {
    if (onSettingsChange) {
      onSettingsChange({
        ...settings,
        notifications: {
          ...settings.notifications,
          [key]: value,
        },
      });
    }
  };

  return (
    <PageContainer>
      <Typography variant="h5" component="h2" mb={3}>
        Ayarlar
      </Typography>

      <Box mb={4}>
        <Typography variant="h6" component="h3" mb={2}>
          Dil ve Para Birimi
        </Typography>
        <Box display="flex" gap={2} mb={2}>
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Dil</InputLabel>
            <Select
              value={settings.language}
              label="Dil"
              onChange={(e) => {
                if (onSettingsChange) {
                  onSettingsChange({
                    ...settings,
                    language: e.target.value as string,
                  });
                }
              }}
            >
              <MenuItem value="tr">Türkçe</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Para Birimi</InputLabel>
            <Select
              value={settings.currency}
              label="Para Birimi"
              onChange={(e) => {
                if (onSettingsChange) {
                  onSettingsChange({
                    ...settings,
                    currency: e.target.value as string,
                  });
                }
              }}
            >
              <MenuItem value="TRY">TRY</MenuItem>
              <MenuItem value="EUR">EUR</MenuItem>
              <MenuItem value="USD">USD</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Box mb={4}>
        <Typography variant="h6" component="h3" mb={2}>
          Bildirimler
        </Typography>
        <Box display="flex" flexDirection="column" gap={1}>
          <FormControlLabel
            control={
              <Switch
                checked={settings.notifications.email}
                onChange={(e) =>
                  handleNotificationChange("email", e.target.checked)
                }
              />
            }
            label="E-posta Bildirimleri"
          />
          <FormControlLabel
            control={
              <Switch
                checked={settings.notifications.sms}
                onChange={(e) =>
                  handleNotificationChange("sms", e.target.checked)
                }
              />
            }
            label="SMS Bildirimleri"
          />
          <FormControlLabel
            control={
              <Switch
                checked={settings.notifications.push}
                onChange={(e) =>
                  handleNotificationChange("push", e.target.checked)
                }
              />
            }
            label="Push Bildirimleri"
          />
        </Box>
      </Box>

      <Box>
        <Typography variant="h6" component="h3" mb={2}>
          Tercihler
        </Typography>
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Koltuk Tercihi</InputLabel>
          <Select
            value={settings.preferences.seatPreference || ""}
            label="Koltuk Tercihi"
            onChange={(e) => {
              if (onSettingsChange) {
                onSettingsChange({
                  ...settings,
                  preferences: {
                    ...settings.preferences,
                    seatPreference: e.target.value as
                      | "window"
                      | "aisle"
                      | "middle",
                  },
                });
              }
            }}
          >
            <MenuItem value="window">Pencere</MenuItem>
            <MenuItem value="aisle">Koridor</MenuItem>
            <MenuItem value="middle">Orta</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </PageContainer>
  );
};
