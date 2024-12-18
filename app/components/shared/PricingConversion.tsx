import React, { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";
import Button from "@/app/components/shared/Button"

export default function PricingModal({ open, handleClose }) {
  const [selectedPlan, setSelectedPlan] = useState(null);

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
      id: 1,
      title: "7-day Trial",
      price: "$3",
      description:
        "(renews at $24.95/mo.)",
      badge: "Recommended",
      discount: null,
    },
    {
      id: 2,
      title: "3 Months Access",
      price: "$56.13",
      discount: "Save 25%",
    },
    {
      id: 3,
      title: "6-Months Access",
      price: "$74.88",
      discount: "Save 50%",
    }
  ];

  return (
    <AnimatePresence>
      {open && (
        <Dialog
          className="z-100 fixed inset-0"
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
                 {/* Plans */}
                  <div className="flex items-center justify-center gap-6 flex-wrap">
                    {plans.map((plan) => (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`relative border-2 rounded-[12px] p-6 text-center cursor-pointer transition-all duration-300 ${
                          selectedPlan === plan.id
                            ? 'border-purple-500 shadow-lg'
                            : 'border-gray-300'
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
                        <p className="text-3xl font-bold text-gray-900 mb-2">{plan.price}</p>
                        {plan.discount && (
                          <div className="text-sm bg-jkitt-purple-50 rounded-[4px] px-1 py-1 text-jkitt-purple-500 font-medium">
                            {plan.discount}
                          </div>
                        )}
                        {plan.description && (
                          <p className="text-sm text-gray-500 mt-2">
                            {plan.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                {/* CTA Button */}
                <div className="mt-8 flex items-center justify-end">
                  <Button type="button" colorScheme="primary">Continue</Button>
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
