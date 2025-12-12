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
} as const;

/**
 * Get metadata for profile main page
 */
export const getProfileMetadata = (): Metadata => {
  return {
    title: profileMetadata.main.title,
    description: profileMetadata.main.description,
  };
};
