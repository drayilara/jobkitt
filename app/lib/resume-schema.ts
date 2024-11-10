import { z } from "zod";

const personalInformationSchema = z.object({
  first_name: z.string(),
  middle_name: z.string().nullable(),
  last_name: z.string(),
  title: z.string().nullable(),
  date_of_birth: z.string().nullable(),
  photo_url: z.string().nullable(),
});

const addressSchema = z.object({
  street: z.string().nullable(),
  city: z.string().nullable(),
  state: z.string().nullable(),
  postal_code: z.string().nullable(),
  country: z.string().nullable(),
});

const contactInformationSchema = z.object({
  email: z.string().nullable(),
  phone: z.string().nullable(),
  address: addressSchema.nullable(),
  linkedin: z.string().nullable(),
  website: z.string().nullable(),
  other_links: z
    .array(
      z.object({
        label: z.string().nullable(),
        url: z.string().nullable(),
      })
    )
    .nullable(),
});

const workExperienceSchema = z.object({
  job_title: z.string().nullable(),
  company_name: z.string().nullable(),
  location: z.string().nullable(),
  start_date: z.string().nullable(), // ISO 8601 date format
  end_date: z.string().nullable(), // ISO 8601 date format or 'Present'
  achievements: z.array(z.string()).nullable(),
});

const educationSchema = z.object({
  institution_name: z.string().nullable(),
  degree: z.string().nullable(),
  field_of_study: z.string().nullable(),
  start_date: z.string().nullable(), // ISO 8601 date format
  end_date: z.string().nullable(), // ISO 8601 date format or 'Present'
  grade: z.string().nullable(),
  activities_and_societies: z.array(z.string()).nullable(),
});

const projectSchema = z.object({
  name: z.string().nullable(),
  description: z.string().nullable(),
  start_date: z.string().nullable(), // ISO 8601 date format
  end_date: z.string().nullable(), // ISO 8601 date format or 'Present'
  url: z.string().nullable(),
  technologies_used: z.array(z.string()).nullable(),
});

const courseSchema = z.object({
  name: z.string().nullable(),
  institution: z.string().nullable(),
  completion_date: z.string().nullable(), // ISO 8601 date format
  certificate_url: z.string().nullable(),
});

const referenceSchema = z.object({
  name: z.string().nullable(),
  relationship: z.string().nullable(),
  company: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
});

export const resumeSchema = z.object({
  personal_information: personalInformationSchema,
  contact_information: contactInformationSchema,
  professional_summary: z.string().nullable(),
  work_experience: z.array(workExperienceSchema).nullable(),
  education: z.array(educationSchema).nullable(),
  skills: z.array(z.string()).nullable(),
  projects: z.array(projectSchema).nullable(),
  languages: z.array(z.string()).nullable(),
  courses: z.array(courseSchema).nullable(),
  references: z.array(referenceSchema).nullable(),
});
