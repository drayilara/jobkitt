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
      projectStartDate: proj.projectStartDate || "",
      projectEndDate: proj.projectEndDate || "",
      url: proj.url || "",
      projectDescription: {
        text: proj.projectDescription || "",
        html: "", // No HTML provided in the response, so leave it empty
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
      courseName: course.name || "",
      instituition: course.institution || "",
      certificateURL: course.certificate_url || "",
      completionDate: course.completion_date || "",
    })) || [],
    references: parsedResume.references?.map((ref) => ({
      refName: ref.name || "",
      relationship: ref.relationship || "",
      company: ref.company || "",
      email: ref.email || "",
      phone: ref.phone || "",
    })) || [],
  };
};


export default mapParsedResumeToForm;