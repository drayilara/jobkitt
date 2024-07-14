"use client";
import { useState } from "react";
import CustomMenu from "@/app/components/shared/CustomMenu";
import ProfileCircleIcon from "@/app/components/icons/ProfileCircleIcon";
import SmallEnvelopeIcon from "@/app/components/icons/SmallEnvelopeIcon";
import PanelIcon from "@/app/components/icons/PanelIcon";
import CableIntegrationsIcon from "@/app/components/icons/CableIntegrationsIcon";
import JobkittSmallMenuIcon from "@/app/components/icons/JobkittSmallMenuIcon";
import DeleteBasket from "@/app/components/icons/DeleteBasket";
import AccountTab from "@/app/components/settings/AccountTab";
import NotificationTab from "@/app/components/settings/NotificationTab";
import BillingTab from "@/app/components/settings/Billing";
import IntegrationsTab from "@/app/components/settings/Integrations";
import ExtensionsTab from "@/app/components/settings/ExtensionsTab";
import ConfirmationModal from "../components/shared/ConfirmationModal";

const Settings = () => {
  const [selectedTab, setSelectedTab] = useState("Account");
  const [openDeleteAccountModal, setOpenDeleteAccountModal] = useState(false);

  const mainMenu = [
    {
      name: "Account",
      icon: ProfileCircleIcon,
      dontHighlight: false,
      specialStyles: {
        container: "",
        text: "",
      },
      onClick: () => setSelectedTab("Account"),
    },
    {
      name: "Notifications",
      icon: SmallEnvelopeIcon,
      dontHighlight: false,
      specialStyles: {
        container: "",
        text: "",
      },
      onClick: () => setSelectedTab("Notifications"),
    },
    {
      name: "Billing and usage",
      icon: PanelIcon,
      dontHighlight: false,
      specialStyles: {
        container: "",
        text: "",
      },
      onClick: () => setSelectedTab("Billing and usage"),
    },
    {
      name: "Integrations",
      icon: CableIntegrationsIcon,
      dontHighlight: false,
      specialStyles: {
        container: "",
        text: "",
      },
      onClick: () => setSelectedTab("Integrations"),
    },
  ];

  const extensionMenu = [
    {
      name: "Manage Extension",
      icon: JobkittSmallMenuIcon,
      dontHighlight: false,
      specialStyles: {
        container: "",
        text: "",
      },
      onClick: () => setSelectedTab("Manage Extension"),
    },
    {
      name: "Delete Account",
      icon: DeleteBasket,
      dontHighlight: true,
      specialStyles: {
        container: "",
        text: "text-jkitt-flame-100",
      },
      onClick: () => setOpenDeleteAccountModal(true),
    },
  ];

  const handleDeleteAccount = () => {};

  const deleteAccountModalConfig = {
    title: "Delete Account",
    subtext:
      "Deleting your account will remove all your jobs and assets, and we cannot recover them.",
    cancelText: "Cancel",
    okText: "Continue",
    handleOk: handleDeleteAccount,
    handleCancel: () => setOpenDeleteAccountModal(false),
  };

  return (
    <div className="max-w-full">
      <ConfirmationModal
        open={openDeleteAccountModal}
        config={deleteAccountModalConfig}
      />
      <h1 className="mb-[64px] text-jkitt-dark-500 text-[32px] font-[700] leading-[38.4px]">
        Settings
      </h1>
      <div className="grid grid-cols-12 gap-[128px]">
        {/* menu section */}
        <div className="col-span-3">
          <div className="mb-[24px]">
            <CustomMenu
              options={mainMenu}
              selected={selectedTab}
            />
          </div>
          <div>
            <CustomMenu
              options={extensionMenu}
              selected={selectedTab}
            />
          </div>
        </div>
        {/* content section */}
        <div className="col-span-7">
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
