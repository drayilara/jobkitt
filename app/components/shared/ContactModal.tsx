import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import CancelIcon from "@/app/components/icons/Cancel";
import InputField from "@/app/components/shared/InputField";
import Profile from "@/app/components/shared/NameImageSubtextProfile";
import { AnimatePresence, motion } from "framer-motion";
import ScrollableTagInput from "@/app/components/shared/ScrollableTagInput";
import Image from "next/image";
import SocialMediaURL from "./SocialMediaCollector";
import FacebookGray from "../icons/FacebookGray";
import TwitterGray from "../icons/TwitterGray";
import GithubGray from "../icons/GithubGray";
import LinkedinGray from "../icons/LinkedInGray";
import BoardLinkage from "./BoardLinkage"
import JobLinkage from "./JobLinkage"
import Button from "./Button"

export default function ContactModal({ open, config }) {
  const [emails, setEmails] = useState<string[]>([]);

  const [phoneNumbers, setPhoneNumbers] = useState<number[]>([]);

  const { handleCloseContactModal } = config;

  const [urls, setUrls] = useState([
    {
      id: 1,
      platform: "LinkedIn",
      url: "",
      placeholder: "www.linkedin.com/in/username",
      icon: <LinkedinGray />,
    },
    {
      id: 2,
      platform: "Twitter",
      url: "",
      placeholder: "www.twitter.com/username",
      icon: <TwitterGray />,
    },
    {
      id: 3,
      platform: "Facebook",
      url: "",
      placeholder: "www.facebook.com/username",
      icon: <FacebookGray />,
    },
    {
      id: 4,
      platform: "Github",
      url: "",
      placeholder: "www.github.com/username",
      icon: <GithubGray />,
    },
  ]);

  const handleURLChange = (platform, newURL) => {
    setUrls(
      urls.map((url) =>
        url.platform === platform ? { ...url, url: newURL } : url
      )
    );
  };

  const fields = [
    {
      label: "Position",
      name: "salaryFromJobModal",
      placeholder: "CEO",
      type: "text",
    },
    {
      label: "Location",
      name: "companyUrlFromJobModal",
      placeholder: "London, UK",
      type: "text",
    },
  ];

  return (
    <AnimatePresence>
      <Dialog className="relative z-10" open={open} onClose={() => {}}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center text-center sm:items-center sm:p-0">
            <DialogPanel
              as={motion.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative transform overflow-y-scroll max-h-[550px] md:min-w-[500px] max-w-lg rounded-[16px] bg-white py-[24px] px-[32px] text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
            >
              <div>
                <div className="flex items-center justify-between mb-[32px]">
                  <h1 className="text-[18px] font-[600] text-jkitt-dark-500">
                    Add a contact
                  </h1>
                  <div
                    onClick={handleCloseContactModal}
                    className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                  >
                    <CancelIcon />
                  </div>
                </div>

                <div className="mb-[36px]">
                  <Profile />
                </div>

                {/* first two inputs */}
                <div className="grid grid-cols-2 gap-[24px]">
                  {fields.map(({ name, label, placeholder, type }) => (
                    <InputField
                      key={name}
                      label={label}
                      name={name}
                      type={type}
                      place_holder={placeholder}
                    />
                  ))}
                </div>

                <div className="space-y-[24px] mt-[24px]">
                  <ScrollableTagInput
                    tags={emails}
                    setTags={setEmails}
                    label="Emails"
                    placeholder="Press enter to enter multiple emails"
                  />

                  <ScrollableTagInput
                    tags={phoneNumbers}
                    setTags={setPhoneNumbers}
                    label="Phone numbers"
                    placeholder="Press enter to enter multiple numbers"
                  />
                </div>

                <div className="my-[32px] w-full">
                  <Image
                    src="/assets/icons/divider.svg"
                    width={100}
                    height={1}
                    className="w-full"
                    alt="divider"
                  />
                </div>
              </div>

              <div className="space-y-[24px]">
                {urls.map((urlData) => (
                  <SocialMediaURL
                    key={urlData.id}
                    platform={urlData.platform}
                    url={urlData.url}
                    placeholder={urlData.placeholder}
                    onChange={handleURLChange}
                    icon={urlData.icon}
                  />
                ))}
              </div>

              <div className="my-[32px] w-full">
                  <Image
                    src="/assets/icons/divider.svg"
                    width={100}
                    height={1}
                    className="w-full"
                    alt="divider"
                  />
              </div>

              <div className="flex flex-col mb-[32px] space-y-[24px]">
              <JobLinkage />

              <BoardLinkage />
              </div>

              <div className="flex items-center justify-end gap-[8px] max-w-[70%] ml-auto">
                
              <Button type="button" onClick={handleCloseContactModal} colorScheme="light" children="Cancel"/>

              <Button type="button" onClick={() => {}} colorScheme="primary" children="Submit"/>
              </div>


            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
