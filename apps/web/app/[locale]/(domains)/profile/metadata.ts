import type { Metadata } from "next";

/**
 * Profile Domain Metadata
 *
 * Next.js-specific metadata definitions for profile pages.
 */

export const profileMetadata = {
  main: {
    description: "Profil bilgilerinizi görüntüleyin ve düzenleyin",
    title: "Profilim - Pegasus Airlines",
  },
} as const;

/**
 * Get metadata for profile main page
 */
export const getProfileMetadata = (): Metadata => {
  return {
    description: profileMetadata.main.description,
    title: profileMetadata.main.title,
  };
};
