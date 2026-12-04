/**
 * Homeokriti Homepage — Hero Interactive Booking Trigger
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { ArrowRightIcon, CalendarIcon } from "@/components/icons";
import { useOptionalBooking } from "@/components/sections/BookingContext";
import { Button, ButtonLink } from "@/components/ui";

export interface HomeHeroActionsProps {
  /** Optional click handler override (used inside standalone previews). */
  onBookConsultation?: () => void;
  className?: string;
}

export function HomeHeroActions({
  onBookConsultation,
  className,
}: HomeHeroActionsProps) {
  const booking = useOptionalBooking();

  const handleBookClick = () => {
    if (onBookConsultation) {
      onBookConsultation();
      return;
    }
    booking?.openBookingModal();
  };

  return (
    <div className={className}>
      <Button
        variant="primary"
        size="lg"
        leadingIcon={<CalendarIcon size={18} />}
        onClick={handleBookClick}
      >
        Book Appointment
      </Button>

      <ButtonLink
        href="/treatments"
        variant="outline"
        size="lg"
        trailingIcon={<ArrowRightIcon size={18} />}
      >
        Explore A&ndash;Z Treatments
      </ButtonLink>
    </div>
  );
}

export default HomeHeroActions;
