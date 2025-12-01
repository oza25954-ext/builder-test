import type { Metadata } from "next";

/**
 * Profile Domain Metadata
 *
 * Next.js-specific metadata definitions for profile pages.
 */

export const profileMetadata = {
  main: {
    title: "Profilim - Pegasus Airlines",
    description: "Profil bilgilerinizi görüntüleyin ve düzenleyin",
  },
  settings: {
    title: "Profil Ayarları - Pegasus Airlines",
    description: "Profil ayarlarınızı düzenleyin",
  },
} as const;

/**
 * Get metadata for profile main page
 */
export function getProfileMetadata(): Metadata {
  return {
    title: profileMetadata.main.title,
    description: profileMetadata.main.description,
  };
}

/**
 * Get metadata for profile settings page
 */
export function getProfileSettingsMetadata(): Metadata {
  return {
    title: profileMetadata.settings.title,
    description: profileMetadata.settings.description,
  };
}
