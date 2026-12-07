/**
 * Homeokriti Doctor Operations Desk Route (/clinic-desk)
 * Author: Mohit Sharma
 * Date: 2026-12-04
 */
import type { Metadata } from "next";
import { ClinicDeskPortal } from "./ClinicDeskPortal";

export const metadata: Metadata = {
  title: "Clinic Operations Desk — Dr. Kritika Sharma",
  description:
    "Private clinic operations portal for Dr. Kritika Sharma (BHMS) at Homeokriti.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ClinicDeskPage() {
  return <ClinicDeskPortal />;
}
