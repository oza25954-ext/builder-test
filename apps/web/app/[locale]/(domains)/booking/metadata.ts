import type { Metadata } from "next";

/**
 * Booking Domain Metadata
 *
 * Next.js-specific metadata definitions for booking pages.
 */

export const bookingMetadata = {
  detail: {
    description: "Rezervasyon detaylarını görüntüleyin",
    title: "Rezervasyon Detayı - Pegasus Airlines",
  },
  list: {
    description: "Rezervasyonlarınızı görüntüleyin ve yönetin",
    title: "Rezervasyonlarım - Pegasus Airlines",
  },
} as const;

/**
 * Get metadata for booking list page
 */
export const getBookingListMetadata = (): Metadata => {
  return {
    description: bookingMetadata.list.description,
    title: bookingMetadata.list.title,
  };
};

/**
 * Get metadata for booking detail page
 */
export const getBookingDetailMetadata = (): Metadata => {
  return {
    description: bookingMetadata.detail.description,
    title: bookingMetadata.detail.title,
  };
};
