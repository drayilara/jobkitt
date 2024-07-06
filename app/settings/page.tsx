"use client";
import {useState} from "react";
import CustomMenu from "@/app/components/shared/CustomMenu"
import ProfileCircleIcon from "@/app/components/icons/ProfileCircleIcon"
import SmallEnvelopeIcon from "@/app/components/icons/SmallEnvelopeIcon"
import PanelIcon from "@/app/components/icons/PanelIcon"
import CableIntegrationsIcon from "@/app/components/icons/CableIntegrationsIcon"
import JobkittSmallMenuIcon from "@/app/components/icons/JobkittSmallMenuIcon"
import DeleteBasket from "@/app/components/icons/DeleteBasket"
import AccountTab from "@/app/components/settings/AccountTab"
import NotificationTab from "@/app/components/settings/NotificationTab"
import BillingTab from "@/app/components/settings/Billing"
import IntegrationsTab from "@/app/components/settings/Integrations"
import ExtensionsTab from "@/app/components/settings/ExtensionsTab"


  const mainMenu = [
        {
            name: "Account",
            icon: ProfileCircleIcon,
            dontHighlight: false,
            specialStyles: {
                container: "",
                text: ""
            },
        },
        {
            name: "Notifications",
            icon: SmallEnvelopeIcon,
            dontHighlight: false,
            specialStyles: {
                container: "",
                text: ""
            },
        },
        {
            name: "Billing and usage",
            icon: PanelIcon,
            dontHighlight: false,
            specialStyles: {
                container: "",
                text: ""
            },
        },
        {
            name: "Integrations",
            icon: CableIntegrationsIcon,
            dontHighlight: false,
            specialStyles: {
                container: "",
                text: ""
            },
        }
    ]

    const extensionMenu = [
        {
            name: "Manage Extension",
            icon: JobkittSmallMenuIcon,
            dontHighlight: false,
            specialStyles: {
                container: "",
                text: ""
            },
        },
        {
            name: "Delete Account",
            icon: DeleteBasket,
            dontHighlight: true,
            specialStyles: {
                container: "",
                text: "text-jkitt-flame-100"
            },
        },
        
    ]

const Settings = () => {
    const [selectedTab, setSelectedTab] = useState("Account")

  return (
    <div className="max-w-full">
      <h1 className="mb-[64px] text-jkitt-dark-500 text-[32px] font-[700] leading-[38.4px]">Settings</h1>

      <div className="grid grid-cols-12 gap-[128px]">
        {/* menu section */}
        <div className="col-span-3">
          <div className="mb-[24px]">
            <CustomMenu
              options={mainMenu}
              selected={selectedTab}
              setSelected={setSelectedTab}
            />
          </div>

          <div>
            <CustomMenu
              options={extensionMenu}
              selected={selectedTab}
              setSelected={setSelectedTab}
            />
          </div>
        </div>

        {/* content section */}
        <div className="col-span-9 max-w-full">
            {selectedTab === "Account" && <AccountTab />}

             {selectedTab === "Notifications" && <NotificationTab />}

             {selectedTab === "Billing and usage" && <BillingTab />}

             {selectedTab === "Integrations" && <IntegrationsTab />}

             {selectedTab === "Manage Extension" && <ExtensionsTab />}
        </div>
      </div>
    </div>
  );
};

export default Settings;
