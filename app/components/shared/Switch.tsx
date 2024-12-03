"use client";

import { Switch } from "@headlessui/react";

export default function CustomSwitch({
  enabled,
  setEnabled,
  scale = "100",
  size = "h-6 w-11",
  circleSize = "h-5 w-5",
  centered = false,
  customTranslate = "group-data-[checked]:translate-x-[16px]",
}) {
  return (
    <Switch
      checked={enabled}
      onChange={setEnabled}
      className={`scale-${scale}  group relative inline-flex ${size} flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-gray-200 transition-colors duration-200 ease-in-out data-[checked]:bg-jkitt-purple-500 ${
        centered ? "items-center " : ""
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block ${circleSize} transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out  ${
          centered ? customTranslate : "group-data-[checked]:translate-x-5"
        }`}
      />
    </Switch>
  );
}
