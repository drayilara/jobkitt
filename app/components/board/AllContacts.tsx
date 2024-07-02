"use client";
import Button from "@/app/components/shared/Button";
import Search from "@/app/components/shared/Search";
import BoardCard from "@/app/components/board/BoardCard"
import ContactCard from "@/app/components/shared/ContactCard"
import ColoredFacebookIcon from "../icons/ColoredFacebookIcon";
import ColoredGithubIcon from "../icons/ColoredGithubIcon";
import ColoredTwitterIcon from "../icons/ColoredTwitterIcon";
import ColoredLinkedinIcon from "../icons/ColoredLinkedinIcon";

const AllBoard = () => {

    const contacts = [
      {
        id: 1,
        image: "",
        name: "Clyde Nathan",
        jobTitle: "CEO, Jobkitt",
        emails: ["clydenathan@jobkitt.co"],
        phones: ["+44 762-345-6789", "+44 123-456-7890"],
        location: "Ontario, CA",
        socialMedia: [
          {
            name: "Facebook",
            url: "https://www.facebook.com/username",
            icon: ColoredFacebookIcon,
          },
          {
            name: "Twitter",
            url: "https://www.twitter.com/username",
            icon: ColoredTwitterIcon,
          },
          {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/username",
            icon: ColoredLinkedinIcon,
          },
          {
            name: "Github",
            url: "https://www.github.com/username",
            icon: ColoredGithubIcon,
          },
        ],
      },
    ];
  return (
      <div className="flex justify-start items-center w-full gap-[16px] rounded-[12px] pr-[100px] flex-wrap">
           {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
        ))}
      </div>
  );
};

export default AllBoard;
