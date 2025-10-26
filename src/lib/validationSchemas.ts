import { z } from "zod";
import { houstonCities } from "@/data/houstonCities";

// Common validation patterns for forms
const phoneRegex = /^[\d\s\-\(\)]+$/;
const nameRegex = /^[a-zA-Z\s\-']+$/;

// Contact form validation
export const contactSchema = z.object({
  firstName: z.string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters")
    .regex(nameRegex, "First name contains invalid characters"),
  lastName: z.string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters")
    .regex(nameRegex, "Last name contains invalid characters"),
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  phone: z.string()
    .trim()
    .max(20, "Phone number must be less than 20 characters")
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || phoneRegex.test(val), {
      message: "Invalid phone number format"
    }),
  subject: z.string().min(1, "Subject is required"),
  message: z.string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be less than 2000 characters"),
  honeypot: z.string().max(0, "Bot detected"),
});

// Service request validation
export const serviceRequestSchema = z.object({
  firstName: z.string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters")
    .regex(nameRegex, "First name contains invalid characters"),
  lastName: z.string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters")
    .regex(nameRegex, "Last name contains invalid characters"),
  phone: z.string()
    .trim()
    .regex(phoneRegex, "Invalid phone number format")
    .max(20, "Phone number must be less than 20 characters"),
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  address: z.string()
    .trim()
    .min(5, "Address is required")
    .max(200, "Address must be less than 200 characters"),
  city: z.string()
    .trim()
    .min(1, "City is required")
    .refine((val) => houstonCities.includes(val), {
      message: "Please enter a valid city in Greater Houston area"
    }),
  zipCode: z.string()
    .regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP code format"),
  serviceCategory: z.string().min(1, "Service category is required"),
  priority: z.string().min(1, "Priority is required"),
  propertyType: z.string().optional(),
  description: z.string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(2000, "Description must be less than 2000 characters"),
  preferredDate: z.string().optional(),
  honeypot: z.string().max(0, "Bot detected"),
});

// Vendor application validation
export const vendorSchema = z.object({
  businessName: z.string()
    .trim()
    .min(2, "Business name is required")
    .max(100, "Business name must be less than 100 characters"),
  contactPerson: z.string()
    .trim()
    .min(2, "Contact person name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(nameRegex, "Name contains invalid characters"),
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  businessPhone: z.string()
    .trim()
    .regex(phoneRegex, "Invalid phone number format")
    .max(20, "Phone number must be less than 20 characters"),
  primaryTrade: z.string().min(1, "Primary trade is required"),
  yearsInBusiness: z.string()
    .regex(/^\d+$/, "Must be a valid number")
    .transform(Number)
    .refine(val => val >= 0 && val <= 100, "Years must be between 0 and 100"),
  licenseNumber: z.string()
    .trim()
    .min(1, "License number is required")
    .max(50, "License number must be less than 50 characters"),
  honeypot: z.string().max(0, "Bot detected"),
});

// Review submission validation
export const reviewSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100, { message: "Name must be less than 100 characters" }),
  location: z.string()
    .trim()
    .min(2, { message: "Location must be at least 2 characters" })
    .max(100, { message: "Location must be less than 100 characters" }),
  rating: z.number()
    .min(1, { message: "Please select a rating" })
    .max(5, { message: "Rating must be between 1 and 5" }),
  review_text: z.string()
    .trim()
    .min(10, { message: "Review must be at least 10 characters" })
    .max(1000, { message: "Review must be less than 1000 characters" }),
});

// Auth validation
export const loginSchema = z.object({
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  password: z.string()
    .min(1, "Password is required"),
});

export const signupSchema = z.object({
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password must be less than 100 characters")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^a-zA-Z0-9]/, "Password must contain at least one special character"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// Call back request validation
export const callBackRequestSchema = z.object({
  firstName: z.string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters")
    .regex(nameRegex, "First name contains invalid characters"),
  lastName: z.string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters")
    .regex(nameRegex, "Last name contains invalid characters"),
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  phone: z.string()
    .trim()
    .regex(phoneRegex, "Invalid phone number format")
    .max(20, "Phone number must be less than 20 characters"),
  city: z.string()
    .trim()
    .min(1, "City is required")
    .refine((val) => houstonCities.includes(val), {
      message: "Please enter a valid city in Greater Houston area"
    }),
  zipCode: z.string()
    .regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP code format"),
  serviceCategory: z.string().min(1, "Service category is required"),
  honeypot: z.string().max(0, "Bot detected"),
});
