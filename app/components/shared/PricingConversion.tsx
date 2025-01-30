"use client"
import React, { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";
import Button from "@/app/components/shared/Button";
import useUser from "@/app/hooks/useUser";
import toast from "react-hot-toast";
import { useGlobalContext } from "@/app/context/GlobalContext";
import generateHtml from "@/app/lib/generateHtml";
import { updateResumeHtml } from "@/app/lib/db";
import { useSearchParams } from "next/navigation";

/* check out v0 for a better pricing modal that you can steal. */

/* these are production priceIds */
const MONTHLY_PRICE_ID = process.env.STRIPE_MONTHLY_SUBSCRIPTION_PRICE_ID;
const THREE_MONTHS_PRICE_ID =
  process.env.STRIPE_THREE_MONTHS_SUBSCRIPTION_PRICE_ID;
const BIANNUAL_PRICE_ID = process.env.STRIPE_BIANNUAL_SUBSCRIPTION_PRICE_ID;

console.log("Monthly Price ID:", MONTHLY_PRICE_ID);
console.log("Three Months Price ID:", THREE_MONTHS_PRICE_ID);
console.log("Biannual Price ID:", BIANNUAL_PRICE_ID);

console.log({ BIANNUAL_PRICE_ID, THREE_MONTHS_PRICE_ID, MONTHLY_PRICE_ID });

export default function PricingModal({ open, handleClose }) {
  console.log("modal reacted...");
  const [selectedPlan, setSelectedPlan] = useState(BIANNUAL_PRICE_ID);
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const { setOpenPricingModal } = useGlobalContext();
  const searchParams = useSearchParams();
  const resumeId = searchParams.get("resumeId");

  console.log({ resumeId });

  const features = [
    { icon: "💡", name: "Improve resumes during import" },
    { icon: "📝", name: "Tailor resume to job description" },
    { icon: "⚙️", name: "Optimized for ATS" },
    { icon: "📂", name: "Templates & Variants" },
    { icon: "⚡", name: "Instant Previews" },
    { icon: "⚡", name: "Powerful suggestions" },
  ];

  const plans = [
    {
      id: BIANNUAL_PRICE_ID,
      title: "Twice a year",
      badge: "Recommended",
      price: "$74.88",
      discount: "Save 50%",
    },
    {
      id: MONTHLY_PRICE_ID,
      title: "Monthly",
      price: "$24.59",
      discount: null,
    },
    {
      id: THREE_MONTHS_PRICE_ID,
      title: "Every 3 months",
      price: "$56.13",
      discount: "Save 25%",
    },
  ];

  console.log("user: ", user);

  const handleCheckout = async () => {
    if (!selectedPlan) {
      toast("Please select a plan");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        "/api/payments/stripe/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ priceId: selectedPlan, userId: user?.uid }),
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to create checkout session: ${response.statusText}`
        );
      }

      const { url, id } = await response.json();

      if (url) {
        setOpenPricingModal(false);
        /* if user is in the studio, store the html for download */
        if (resumeId) {
          const fullHtmlContent = generateHtml();
          await updateResumeHtml(resumeId, fullHtmlContent, true);
          localStorage.setItem("downloadThisResume", resumeId);
        }
        window.open(url, "_blank");
      } else {
        throw new Error("Invalid response: URL not provided");
      }

      console.log(`Checkout session created with ID: ${id}`);
    } catch (error) {
      console.error("Error during checkout:", error);
      toast("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <Dialog
          className="z-[100] fixed inset-0"
          open={open}
          onClose={handleClose}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          />
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full justify-center p-4 text-center items-center sm:p-0">
              <DialogPanel
                as={motion.div}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative transform overflow-hidden rounded-[16px] bg-white px-6 py-8 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-xl"
              >
                {/* Modal Header */}
                <div className="flex justify-between items-start">
                  <div></div>
                  <div className="flex flex-col items-center justify-center">
                    <DialogTitle className="text-[32px] font-[600] text-gray-800 flex items-center gap-[25px] mb-[5px]">
                      Get more power
                      <span>🎉</span>
                    </DialogTitle>
                    <p className="text-jkitt-dark-400 text-center mb-6">
                      Unlock access to powerful tools
                    </p>
                  </div>

                  <div
                    onClick={handleClose}
                    className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                  >
                    <CancelIcon />
                  </div>
                </div>
                {/* Modal Content */}
                <div className="">
                  {/* Features Overview */}
                  <div className="mb-6 grid grid-cols-2 gap-y-4 text-sm text-gray-600 items-center">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span>{feature.icon}</span>
                        <span>{feature.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-center gap-6 flex-wrap">
                    {plans.map((plan) => (
                      <div
                        key={plan.id}
                        onClick={() => {
                          console.log("Selected Plan ID:", plan.id);
                          setSelectedPlan(plan.id);
                        }}
                        className={`relative border-2 rounded-[12px] p-6 text-center cursor-pointer transition-all duration-300 min-h-[150px] ${
                          selectedPlan == plan.id
                            ? "border-purple-500 shadow-lg"
                            : "border-gray-300"
                        }`}
                      >
                        {plan.badge && (
                          <div className="absolute top-0 right-0 mt-1 mr-2 px-3 text-xs font-semibold text-white bg-gradient-to-b from-[#6B41F6] to-[#8967F8] rounded-[12px]">
                            {plan.badge}
                          </div>
                        )}
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">
                          {plan.title}
                        </h4>
                        <p className="text-3xl font-bold text-gray-900 mb-2">
                          {plan.price}
                        </p>
                        {plan.discount && (
                          <div className="text-sm bg-jkitt-purple-50 rounded-[4px] px-1 py-1 text-jkitt-purple-500 font-medium">
                            {plan.discount}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                {/* CTA Button */}
                <div className="mt-8 flex items-center justify-end">
                  <Button
                    onClick={handleCheckout}
                    type="button"
                    colorScheme="primary"
                    disabled={loading}
                    loading={loading}
                  >
                    Continue
                  </Button>
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
