const mapParsedResumeToForm = (parsedResume) => {
  return {
    personalInfo: {
      firstName: parsedResume.personalInfo?.firstName || "",
      lastName: parsedResume.personalInfo?.lastName || "",
      jobTitle: parsedResume.personalInfo?.jobTitle || "",
    },
    experience: parsedResume.experience?.map((exp) => ({
      jobTitle: exp.jobTitle || "",
      location: exp.location || "",
      startDate: exp.startDate || "",
      endDate: exp.endDate || "",
      companyName: exp.companyName || "",
      achievements: exp.achievements?.map((ach) => ({
        text: ach || "",
        html: "", // No HTML provided in the response, so leave it empty
      })) || [],
    })) || [],
    education: parsedResume.education?.map((edu) => ({
      institutionName: edu.institutionName || "",
      fieldOfStudy: edu.fieldOfStudy || "",
      startDate: edu.startDate || "",
      graduationDate: edu.graduationDate || "",
      degree: edu.degree || "",
      grade: edu.grade || "",
      achievements: edu.achievements?.map((ach) => ({
        text: ach || "",
        html: "", // No HTML provided in the response, so leave it empty
      })) || [],
    })) || [],
    professional: {
      text: parsedResume.professional?.text || "",
      html: "", // No HTML provided in the response, so leave it empty
    },
    skills: {
      ai: [], // No AI skills by default
      manual: parsedResume.skills || [], // All skills are considered manual by default
    },
    projects: parsedResume.projects?.map((proj) => ({
      projectTitle: proj.projectTitle || "",
      toolsUsed: proj.toolsUsed || "",
      startDate: proj.startDate || "",
      endDate: proj.endDate || "",
      url: proj.url || "",
      description: {
        text: proj.projectDescription || "",
        html: "",
      },
    })) || [],
    contactInformation: {
      email: parsedResume.contactInformation?.email || "",
      phone: parsedResume.contactInformation?.phone || "",
      linkedIn: parsedResume.contactInformation?.linkedIn || "",
      website: parsedResume.contactInformation?.website || "",
      otherLinks: parsedResume.contactInformation?.otherLinks || [],
      address: {
        country: parsedResume.contactInformation?.address?.country || "",
        city: parsedResume.contactInformation?.address?.city || "",
        state: parsedResume.contactInformation?.address?.state || "",
      },
    },
    courses: parsedResume.courses?.map((course) => ({
      courseName: course.courseName || "",
      instituition: course.instituition || "",
      certificateURL: course.certificateURL || "",
      completionDate: course.completionDate || "",
    })) || [],
    references: parsedResume.references?.map((ref) => ({
      name: ref.name || "",
      company: ref.company || "",
      email: ref.email || "",
      phone: ref.phone || "",
      title: ref.title || ""
    })) || [],
  };
};


export default mapParsedResumeToForm;