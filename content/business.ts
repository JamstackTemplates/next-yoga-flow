import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';

/** Homepage hero headline. */
export const headline: string = "Gentle yoga for the first light of the day.";
/** Plain-text studio introduction. */
export const introduction: string = "Slow classes by Lake Merritt, from 6:30 sunrise flow to Sunday yoga nidra. Mats, props and tea are on us; just bring yourself.";
/** Public enquiry email, always visible on Contact and in the footer. */
export const publicEmail = "hello@sunriselotus.yoga";
/** Public telephone number, or "" when omitted. */
export const publicPhone: string = "(510) 555-0147";
/** Single-line formatted address used for display, map links and JSON-LD, or "" when omitted. */
export const mapAddress: string = "1420 Lakeshore Avenue, Oakland, CA, 94606, US";
/** Nearby public landmark phrase shown in demo location copy, cleared when address is customized. */
export const studioLandmark: string = "a short walk from the Lake Merritt Pergola";
/** Weekly studio opening schedule in local time, or "" when omitted. */
export const openingSchedule: string = "Mo-Fr 06:00–20:30; Sa 07:00–18:00; Su 07:30–13:00";
/** True on the unmodified demo template; switched to false when opening hours are customized. */
export const useDemoHours: boolean = true;
/** Arrival, parking, bike and transit details, cleared when address is customized. */
export const studioGettingThere: readonly string[] = [
  'Street parking along Lakeshore Avenue right outside the studio.',
  'Covered bike rack beside the front door.',
  'About 15 minutes’ walk around the lake from 19th Street Oakland BART.',
];

export interface BusinessAddress {
  /** Single-line formatted address used for display and map links, or "" when omitted. */
  formatted: string;
  /** Nearby public landmark phrase shown in location copy, or "" when omitted. */
  landmark: string;
}

export interface Business {
  /** Public display name from site.config.json. */
  name: string;
  /** Short headline for the home page and fallback metadata. */
  tagline: string;
  /** Plain-text studio introduction. */
  introduction: string;
  /** Public meta description from site.config.json. */
  metaDescription: string;
  /** Public enquiry email, always visible on Contact and in the footer. */
  email: string;
  /** Public telephone number, or "" when omitted. */
  phone: string;
  /** Studio street address and nearby landmark. */
  address: BusinessAddress;
  /** Arrival, parking, bike and transit details. */
  gettingThere: readonly string[];
  /** Seven same-day studio opening intervals, or [] when omitted. */
  hours: readonly OpeningHours[];
  /** Contact copy; the hosted Jamstacks form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** Enquiry guidance without implying a reservation or payment. */
    introduction: string;
    /** Prompt ideas for the visitor's message text. */
    usefulToInclude: readonly string[];
  };
}

export const business: Business = {
  name: config.name,
  tagline: headline,
  introduction,
  metaDescription: config.description,
  email: publicEmail,
  phone: publicPhone,
  address: {
    formatted: mapAddress,
    landmark: studioLandmark,
  },
  gettingThere: studioGettingThere,
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    title: 'Say hello before your first class',
    introduction:
      'Not sure where to start? Tell us a little about yourself and we’ll suggest a class. Sending a message doesn’t reserve a mat or buy a pass; we reply by email, usually the same day.',
    usefulToInclude: [
      'The class and day you’re thinking of',
      'How much yoga you’ve done before, if any',
      'Any injury, condition or pregnancy the teacher should know about',
      'The best time to reach you',
    ],
  },
};
