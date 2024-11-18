import { z } from "zod";

const personalInformationSchema = z.object({
  first_name: z.string(),
  last_name: z.string(),
  job_title: z.string().nullable(),
});


const addressSchema = z.object({
  city: z.string().nullable(),
  state: z.string().nullable(),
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
  start_date: z.string().nullable(),
  end_date: z.string().nullable(), 
  achievements: z.array(z.string()).nullable(),
});

const educationSchema = z.object({
  institution_name: z.string().nullable(),
  degree: z.string().nullable(),
  field_of_study: z.string().nullable(),
  end_date: z.string().nullable(),
  grade: z.string().nullable(),
  achievements: z.array(z.string()).nullable(),
});

const projectSchema = z.object({
  name: z.string().nullable(),
  description: z.string().nullable(),
  start_date: z.string().nullable(), 
  end_date: z.string().nullable(), 
  url: z.string().nullable(),
  technologies_used: z.array(z.string()).nullable(),
});

const courseSchema = z.object({
  name: z.string().nullable(),
  institution: z.string().nullable(),
  completion_date: z.string().nullable(),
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

export const professionalSummaryInputSchema = z.object({
  skills: z.array(z.string()).nullable(),
  description: z.string().nullable(),
  experience: z.array(workExperienceSchema).nullable(),
  userText: z.string().nullable()
})

export const professionalSummaryOutputSchema = z.object({
  data: z.array(
    z.object({
      summary: z.string(),
      score: z.string()
    })
  ).nullable(),
});

export const skillsInputSchema = z.object({
  description: z.string().nullable(),
  projects: z.array(projectSchema).nullable(),
  courses: z.array(courseSchema).nullable(),
})

export const workExperiencInputSchema = z.object({
  userText: z.string().nullable(),
  description: z.string().nullable(),
})

export const workExperienceOutputSchema = z.object({
  data: z.array(
    z.object({
      experience: z.string(),
      score: z.string()
    })
  ).nullable(),
});

export const skillsOutputSchema = z.object({
  data: z.array(
    z.object({
      skill: z.string(),
      score: z.string()
    })
  ).nullable(),
});
