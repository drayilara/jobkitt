import React from "react";
import SingleEllipseBlack from "@/app/components/icons/SingleEllipse";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import DeleteBasket from "@/app/components/icons/DeleteBasket";
import Pencil from "@/app/components/icons/Pencil";
import PurpleProfileAvatar from "../icons/PurpleProfileAvatar";
import ContactsList from "@/app/components/shared/PhoneEmailList";
import SmallGrayPhoneIcon from "@/app/components/icons/SmallGrayPhoneIcon";
import SmallGrayLocationIcon from "@/app/components/icons/SmallGrayLocationIcon";
import SmallGrayEnvelopeIcon from "@/app/components/icons/SmallGrayEnvelopeIcon";
import Image from "next/image";
import Link from "next/link";

const ContactCard = ({ contact }) => {
  const options = [
    {
      label: "Edit",
      icon: Pencil,
      styles: "text-jkitt-dark-200",
    },
    {
      label: "Delete",
      icon: DeleteBasket,
      styles: "text-jkitt-flame-100",
    },
  ];

  return (
    <div className="min-w-[258px] bg-jkitt-neutral-400 p-[12px] rounded-[6px]">
      <div className="flex justify-end items-center mb-[12px]">
        {
          <OptionsDropdown
            options={options}
            trigger={<SingleEllipseBlack />}
            higlightTrigger={false}
            orientation="right"
          />
        }
      </div>

      <div className="flex justify-center items-center mb-[12px]">
        {contact.image ? (
          /* convert this to next image later and cofigure domain */
          <img
            src={contact.image}
            alt="contact-image"
            width={48}
            height={48}
            className="rounded-[9px]"
          />
        ) : (
          <PurpleProfileAvatar width={48} height={48} />
        )}
      </div>

      <div className="text-center mb-[24px]">
        <h2 className="font-[700] text-[14px] text-jkitt-dark-500">
          {contact.name}
        </h2>
        <p className="font-[500] text-[12px] text-jkitt-dark-300">
          {contact.jobTitle}
        </p>
      </div>

      <div className="text-center mb-[24px] w-full space-y-[8px]">
        <div className="flex items-center justify-start gap-[8px]">
          <SmallGrayEnvelopeIcon />
          <ContactsList contacts={contact.emails} type="email" />
        </div>

        <div className="flex items-center justify-start gap-[8px]">
          <SmallGrayLocationIcon />
          <p className="text-[12px] font-[500] text-jkitt-dark-500">
            {contact.location}
          </p>
        </div>

        <div className="flex items-center justify-start gap-[8px]">
          <SmallGrayPhoneIcon />
          <ContactsList contacts={contact.phones} type="phone" />
        </div>
      </div>

      <Image
        src="/assets/icons/divider.svg"
        alt="divider"
        width={250}
        height={17}
        className="w-full mb-[12px]"
      />

      <div className="mt-[12px] flex items-center justify-between">
        {contact.socialMedia.map((platform, index) => (
          <Link key={index} href={platform.url}>
            {<platform.icon />}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ContactCard;
