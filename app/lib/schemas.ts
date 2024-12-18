import { z } from "zod";

const personalInformationSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  jobTitle: z.string(),
});

const addressSchema = z.object({
  country: z.string().nullable(),
  city: z.string().nullable(),
  state: z.string().nullable(),
});

const contactInformationSchema = z.object({
  email: z.string().nullable(),
  phone: z.string().nullable(),
  linkedIn: z.string().nullable(),
  website: z.string().nullable(),
  otherLinks: z.array(z.string()).nullable(),
  address: addressSchema.nullable(),
});

const workExperienceSchema = z.object({
  jobTitle: z.string().nullable(),
  location: z.string().nullable(),
  startDate: z.string().nullable(),
  endDate: z.string().nullable(),
  companyName: z.string().nullable(),
  achievements: z.array(z.string()).nullable(),
});

const educationSchema = z.object({
  institutionName: z.string().nullable(),
  fieldOfStudy: z.string().nullable(),
  graduationDate: z.string().nullable(),
  degree: z.string().nullable(),
  grade: z.string().nullable(),
  achievements: z.array(z.string()).nullable(),
});

const skillsSchema = z.array(z.string()).nullable()

const projectSchema = z.object({
  projectTitle: z.string().nullable(),
  toolsUsed: z.string().nullable(),
  projectStartDate: z.string().nullable(),
  projectEndDate: z.string().nullable(),
  url: z.string().nullable(),
  projectDescription: z.string().nullable(), // Return a single string
});

const courseSchema = z.object({
  courseName: z.string().nullable(),
  instituition: z.string().nullable(),
  certificateURL: z.string().nullable(),
  completionDate: z.string().nullable(),
});

const referenceSchema = z.object({
  refName: z.string().nullable(),
  relationship: z.string().nullable(),
  company: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
});

const professionalSummarySchema = z.object({
  text: z.string().nullable(),
});

export const resumeSchema = z.object({
  personalInfo: personalInformationSchema,
  experience: z.array(workExperienceSchema).nullable(),
  education: z.array(educationSchema).nullable(),
  professional: professionalSummarySchema,
  skills: skillsSchema,
  projects: z.array(projectSchema).nullable(),
  contactInformation: contactInformationSchema,
  courses: z.array(courseSchema).nullable(),
  references: z.array(referenceSchema).nullable(),
});


/* ===================== */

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
