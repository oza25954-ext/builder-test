import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Typography,
  MenuItem,
  PageContainer,
  FormSelect,
  FormSwitch,
} from "@pegasus/design-system";

import {
  profileSettingsSchema,
  transformFromApiFormat,
  transformToApiFormat,
  type ProfileSettingsFormData,
} from "../../schemas/profileSchema";
import type { ProfileSettings as ProfileSettingsType } from "../../models/UserProfile";

type ProfileFormProps = {
  settings: ProfileSettingsType;
  onSettingsChange?: (settings: ProfileSettingsType) => void;
  onSubmit?: (data: ProfileSettingsFormData) => void | Promise<void>;
};

export const ProfileForm = ({
  settings,
  onSettingsChange,
  onSubmit,
}: ProfileFormProps) => {
  const { control, handleSubmit, watch } = useForm<ProfileSettingsFormData>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: transformFromApiFormat(settings),
    mode: "onChange",
  });

  // Watch for changes and call onSettingsChange if provided
  const watchedValues = watch();

  // Convert form data back to API format when values change
  React.useEffect(() => {
    if (onSettingsChange) {
      const transformedData = transformToApiFormat(watchedValues);
      onSettingsChange(transformedData as ProfileSettingsType);
    }
  }, [watchedValues, onSettingsChange]);

  const handleFormSubmit = (data: ProfileSettingsFormData) => {
    if (onSubmit) {
      const transformedData = transformToApiFormat(data);
      onSubmit(transformedData);
    }
  };

  return (
    <PageContainer>
      <form id="profile-form" onSubmit={handleSubmit(handleFormSubmit)}>
        <Typography variant="h5" component="h2" mb={3}>
          Ayarlar
        </Typography>

        <Box mb={4}>
          <Typography variant="h6" component="h3" mb={2}>
            Dil ve Para Birimi
          </Typography>
          <Box display="flex" gap={2} mb={2}>
            <FormSelect name="language" control={control} label="Dil">
              <MenuItem value="tr">Türkçe</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </FormSelect>
            <FormSelect name="currency" control={control} label="Para Birimi">
              <MenuItem value="TRY">TRY</MenuItem>
              <MenuItem value="EUR">EUR</MenuItem>
              <MenuItem value="USD">USD</MenuItem>
            </FormSelect>
          </Box>
        </Box>

        <Box mb={4}>
          <Typography variant="h6" component="h3" mb={2}>
            Bildirimler
          </Typography>
          <Box display="flex" flexDirection="column" gap={1}>
            <FormSwitch
              name="notifications.email"
              control={control}
              label="E-posta Bildirimleri"
            />
            <FormSwitch
              name="notifications.sms"
              control={control}
              label="SMS Bildirimleri"
            />
            <FormSwitch
              name="notifications.push"
              control={control}
              label="Push Bildirimleri"
            />
          </Box>
        </Box>

        <Box>
          <Typography variant="h6" component="h3" mb={2}>
            Tercihler
          </Typography>
          <FormSelect
            name="preferences.seatPreference"
            control={control}
            label="Koltuk Tercihi"
          >
            <MenuItem value="">Seçiniz</MenuItem>
            <MenuItem value="window">Pencere</MenuItem>
            <MenuItem value="aisle">Koridor</MenuItem>
            <MenuItem value="middle">Orta</MenuItem>
          </FormSelect>
        </Box>
      </form>
    </PageContainer>
  );
};
