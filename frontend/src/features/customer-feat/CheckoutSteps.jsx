import React from "react";
import { Check } from "lucide-react";

const steps = [
  { label: "Size" },
  { label: "Flavor" },
  { label: "Preference" },
  { label: "Decoration" },
  { label: "Checkout" },
];

export default function CheckoutSteps({ currentStep }) {
  return (
    <div className="flex items-center justify-center space-x-3 sm:space-x-3 my-15">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <React.Fragment key={step.label}>
            {/* Step */}
            <div className="flex items-center space-x-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold
                ${
                  isCompleted
                    ? "bg-green-500"
                    : isCurrent
                    ? "bg-amber-800"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {isCompleted ? <Check size={16} /> : stepNumber}
              </div>
              <span
                className={`text-sm font-medium ${
                  isCompleted || isCurrent ? "text-gray-800" : "text-gray-500"
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* Line Connector */}
            {index < steps.length - 1 && (
              <div
                className={`w-10 sm:w-16 h-[2px] ${
                  isCompleted ? "bg-green-500" : "bg-gray-300"
                }`}
              ></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
