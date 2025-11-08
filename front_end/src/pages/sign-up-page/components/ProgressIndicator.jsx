import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const ProgressIndicator = ({ currentStep = 1, totalSteps = 3 }) => {
  const steps = [
    {
      number: 1,
      title: "Account Setup",
      description: "Basic information and credentials",
      icon: "User",
    },
    {
      number: 2,
      title: "Health Profile",
      description: "Optional health preferences",
      icon: "Heart",
    },
    {
      number: 3,
      title: "Email Verification",
      description: "Confirm your email address",
      icon: "Mail",
    },
  ];

  const getStepStatus = (stepNumber) => {
    if (stepNumber < currentStep) return "completed";
    if (stepNumber === currentStep) return "current";
    return "upcoming";
  };

  const getStepStyles = (status) => {
    switch (status) {
      case "completed":
        return {
          bg: "bg-green-500",
          text: "text-white",
          border: "border-green-500",
        };
      case "current":
        return {
          bg: "bg-blue-500",
          text: "text-white",
          border: "border-blue-500",
        };
      default:
        return {
          bg: "bg-gray-200",
          text: "text-gray-500",
          border: "border-gray-200",
        };
    }
  };

  // return (
  //   <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
  //     <h3 className="text-lg font-semibold text-gray-900 mb-4">
  //       Registration Progress
  //     </h3>
  //     <div className="space-y-4">
  //       {steps?.map((step, index) => {
  //         const status = getStepStatus(step?.number);
  //         const styles = getStepStyles(status);

  //         return (
  //           <motion.div
  //             key={step?.number}
  //             initial={{ opacity: 0, x: -20 }}
  //             animate={{ opacity: 1, x: 0 }}
  //             transition={{ delay: index * 0.1 }}
  //             className="flex items-start space-x-4"
  //           >
  //             {/* Step Number/Icon */}
  //             <div
  //               className={`
  //               w-10 h-10 rounded-full ${styles?.bg} ${styles?.border} border-2
  //               flex items-center justify-center transition-all duration-300
  //             `}
  //             >
  //               {status === "completed" ? (
  //                 <Icon name="Check" size={16} className="text-white" />
  //               ) : (
  //                 <Icon name={step?.icon} size={16} className={styles?.text} />
  //               )}
  //             </div>
  //             {/* Step Content */}
  //             <div className="flex-1">
  //               <h4
  //                 className={`font-medium ${
  //                   status === "current"
  //                     ? "text-blue-900"
  //                     : status === "completed"
  //                     ? "text-green-900"
  //                     : "text-gray-500"
  //                 }`}
  //               >
  //                 {step?.title}
  //               </h4>
  //               <p className="text-sm text-gray-600 mt-1">
  //                 {step?.description}
  //               </p>
  //             </div>
  //             {/* Progress Line */}
  //             {index < steps?.length - 1 && (
  //               <div className="absolute left-9 mt-10 w-0.5 h-8 bg-gray-200">
  //                 <motion.div
  //                   className="w-full bg-blue-500 transition-all duration-300"
  //                   initial={{ height: 0 }}
  //                   animate={{
  //                     height:
  //                       status === "completed"
  //                         ? "100%"
  //                         : status === "current"
  //                         ? "50%"
  //                         : "0%",
  //                   }}
  //                 />
  //               </div>
  //             )}
  //           </motion.div>
  //         );
  //       })}
  //     </div>
  //     {/* Progress Bar */}
  //     <div className="mt-6">
  //       <div className="flex justify-between text-sm text-gray-600 mb-2">
  //         <span>Progress</span>
  //         <span>{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
  //       </div>
  //       <div className="w-full bg-gray-200 rounded-full h-2">
  //         <motion.div
  //           className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
  //           initial={{ width: 0 }}
  //           animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
  //         />
  //       </div>
  //     </div>
  //   </div>
  // );
};

export default ProgressIndicator;
