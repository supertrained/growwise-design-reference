
import * as z from "zod";

// Step 1: Personal Info
export const personalInfoSchema = z.object({
  first_name: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  last_name: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters."
  }).regex(
    /^(?=.*[a-zA-Z])(?=.*\d)/,
    "Password must include at least one letter and one number."
  ),
  confirmPassword: z.string().min(1, {
    message: "Please confirm your password.",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ["confirmPassword"],
});

// Step 2: Location - Updated to handle coordinates
export const locationSchema = z.object({
  address: z.string().min(5, {
    message: "Please enter a valid address.",
  }),
  timezone: z.string().min(1, {
    message: "Please select a timezone.",
  }),
  hardiness_zone: z.string().min(1, {
    message: "Please select your hardiness zone.",
  }),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
});

// Step 3: Preferences
export const preferencesSchema = z.object({
  weight: z.enum(["metric", "imperial"]),
  volume: z.enum(["metric", "imperial"]),
  temperature: z.enum(["celsius", "fahrenheit"]),
  distance: z.enum(["metric", "imperial"]),
});

export type PersonalInfoData = z.infer<typeof personalInfoSchema>;
export type LocationData = z.infer<typeof locationSchema>;
export type PreferencesData = z.infer<typeof preferencesSchema>;
