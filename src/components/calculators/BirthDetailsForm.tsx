"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { TextInput, DateInput } from "@/components/ui/Input";
import type { BirthDetails } from "@/lib/astro-engine";
import { CityPicker } from "./CityPicker";

interface BirthDetailsFormProps {
  label?: string;
  value: Partial<BirthDetails>;
  onChange: (details: Partial<BirthDetails>) => void;
  showTime?: boolean;
  showLocation?: boolean;
  requireTime?: boolean;
  requireLocation?: boolean;
  errors?: Record<string, string>;
  className?: string;
  /** Optional labels so a locale page can translate the form without changing other tools. */
  dateLabel?: string;
  timeLabel?: string;
  timeHintOptional?: string;
  timeHintRequired?: string;
  missingTimeNoteLabel?: string;
  missingTimeNote?: string;
  placeLabel?: string;
  placePlaceholder?: string;
  placeEmptyLabel?: string;
  placeInputId?: string;
}

export function BirthDetailsForm({
  label,
  value,
  onChange,
  showTime = true,
  showLocation = false,
  requireTime = false,
  requireLocation = false,
  errors = {},
  className,
  dateLabel = "Date of Birth",
  timeLabel = "Time of Birth",
  timeHintOptional = "Optional — improves accuracy",
  timeHintRequired = "Required for accurate results",
  missingTimeNoteLabel = "Note:",
  missingTimeNote = "Without a birth time, Moon sign accuracy may be reduced and Ascendant cannot be calculated.",
  placeLabel,
  placePlaceholder,
  placeEmptyLabel,
  placeInputId,
}: BirthDetailsFormProps) {
  return (
    <fieldset className={cn("flex flex-col gap-4", className)}>
      {label && (
        <legend
          className="text-base font-semibold mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {label}
        </legend>
      )}

      <DateInput
        label={dateLabel}
        value={value.date || ""}
        onChange={(e) => onChange({ ...value, date: e.target.value })}
        error={errors.date}
        required
      />

      {showTime && (
        <TextInput
          label={timeLabel}
          type="time"
          value={value.time || ""}
          onChange={(e) => onChange({ ...value, time: e.target.value })}
          error={errors.time}
          hint={requireTime ? timeHintRequired : timeHintOptional}
          required={requireTime}
        />
      )}

      {showLocation && (
        <CityPicker
          value={value}
          onChange={onChange}
          error={errors.place}
          required={requireLocation}
          label={placeLabel}
          placeholder={placePlaceholder}
          emptyLabel={placeEmptyLabel}
          inputId={placeInputId}
        />
      )}

      {showTime && !requireTime && !value.time && (
        <div className="text-xs text-[var(--color-muted-fg)] bg-[var(--color-muted)] px-3 py-2 rounded-[var(--radius-md)]">
          <strong>{missingTimeNoteLabel}</strong> {missingTimeNote}
        </div>
      )}
    </fieldset>
  );
}
