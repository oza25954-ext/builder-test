import type { Metadata } from "next";

/**
 * Booking Domain Metadata
 *
 * Next.js-specific metadata definitions for booking pages.
 */

export const bookingMetadata = {
  list: {
    title: "Rezervasyonlarım - Pegasus Airlines",
    description: "Rezervasyonlarınızı görüntüleyin ve yönetin",
  },
  detail: {
    title: "Rezervasyon Detayı - Pegasus Airlines",
    description: "Rezervasyon detaylarını görüntüleyin",
  },
} as const;

/**
 * Get metadata for booking list page
 */
export const getBookingListMetadata = (): Metadata => {
  return {
    title: bookingMetadata.list.title,
    description: bookingMetadata.list.description,
  };
};

/**
 * Get metadata for booking detail page
 */
export const getBookingDetailMetadata = (): Metadata => {
  return {
    title: bookingMetadata.detail.title,
    description: bookingMetadata.detail.description,
  };
};
