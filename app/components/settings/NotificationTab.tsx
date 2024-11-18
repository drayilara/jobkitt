import React, { useState } from "react";
import ButtonWithoutTransition from "@/app/components/shared/ButtonWithoutTransition";
import EmailCollection from "@/app/components/shared/EmailCollection";
import PhoneCollection from "@/app/components/shared/PhoneCollection"


const NotificationsTab = () => {
  const [isEmailToggled, setIsEmailToggled] = useState(true);
  const [isPhoneToggled, setIsPhoneToggled] = useState(true);
  const [emails, setEmails] = useState(["cliffordeleja@jobkitt.co"]);
  const [phone, setPhone] = useState("");

  const handlePhoneChange = () => {}

  return (
    <div className="w-full">
      
    <h1 className="text-[25px] font-[600] text-jkitt-dark-500 mb-[32px]">
        Notifications
    </h1>

    <div className="w-full space-y-[48px]">
         <EmailCollection
            isToggled={isEmailToggled}
            setIsToggled={setIsEmailToggled}
            emails={emails}
            setEmails={setEmails}
            title="Email"
            subtitle="Receive Email reminders, updates and messages"
            smallText="You can send reminders to up to 3 email addresses"
        />

       
        <PhoneCollection
            isToggled={isPhoneToggled}
            handleChange={handlePhoneChange}
            setIsToggled={setIsPhoneToggled}
            phone={phone}
            title="WhatsApp"
            subtitle="Receive Email reminders, updates and messages"
            placeholder="Some text"
            inputWidth="50%"
        />
              
        <div className="flex items-center justify-end gap-[8px] w-[40%] ml-auto">
          <ButtonWithoutTransition colorScheme="light" children="Cancel"/>
          <ButtonWithoutTransition colorScheme="primary" children="Save changes"/>
        </div>
      </div>
    </div>
  );
};

export default NotificationsTab;
