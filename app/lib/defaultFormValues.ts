export const defaultFormValues = {
      personalInfo: {
        firstName: "",
        lastName: "",
        jobTitle: "",
      },
      experience: [
        {
          jobTitle: "",
          companyName: "",
          location: "",
          startDate: "",
          endDate: "",
          achievements: [
            {
              text: "",
              html: "",
            },
          ],
        },
      ],
      education: [
        {
          institutionName: "",
          fieldOfStudy: "",
          startDate: "",
          graduationDate: "",
          degree: "",
          grade: "",
          achievements: [
            {
              text: "",
              html: "",
            },
          ],
        },
      ],
      professional: {
        text: "",
        html: "",
      },
      skills: {
        ai: [],
        manual: [],
      },
      projects: [
        {
          projectTitle: "",
          toolsUsed: "",
          startDate: "",
          endDate: "",
          url: "",
          description: {
            text: "",
            html: "",
          },
        },
      ],
      contactInformation: {
        email: "",
        phone: "",
        linkedIn: "",
        website: "",
        otherLinks: [],
        address: {
          country: "",
          city: "",
          state: "",
        },
      },
      courses: [
        {
          courseName: "",
          instituition: "",
          certificateURL: "",
          completionDate: "",
        },
      ],
      references: [
        {
          name: "",
          title: "",
          company: "",
          email: "",
          phone: "",
        },
      ],
    }