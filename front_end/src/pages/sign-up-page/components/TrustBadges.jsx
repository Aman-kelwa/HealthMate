import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const TrustBadges = () => {
  const trustElements = [
    {
      icon: "Shield",
      title: "HIPAA Compliant",
      description:
        "Your health data is protected under strict medical privacy standards",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: "Lock",
      title: "End-to-End Encryption",
      description:
        "All communications are encrypted with military-grade security",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: "Users",
      title: "50,000+ Users Trust Us",
      description: "Join a community of health-conscious individuals",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: "Award",
      title: "Medical Expert Verified",
      description: "Content reviewed by licensed healthcare professionals",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  // return (
  //   <div className="space-y-4">
  //     <h3 className="text-lg font-semibold text-gray-900 mb-4">
  //       Why Choose HealthMate?
  //     </h3>
  //     {trustElements?.map((element, index) => (
  //       <motion.div
  //         key={index}
  //         initial={{ opacity: 0, x: -20 }}
  //         animate={{ opacity: 1, x: 0 }}
  //         transition={{ delay: index * 0.1 }}
  //         className={`${element?.bgColor} border border-opacity-20 rounded-xl p-4 transition-all duration-300 hover:shadow-md`}
  //       >
  //         <div className="flex items-start space-x-3">
  //           <div
  //             className={`w-10 h-10 ${element?.bgColor} rounded-lg flex items-center justify-center`}
  //           >
  //             <Icon name={element?.icon} size={20} className={element?.color} />
  //           </div>
  //           <div>
  //             <h4 className="font-semibold text-gray-900 mb-1">
  //               {element?.title}
  //             </h4>
  //             <p className="text-sm text-gray-600">{element?.description}</p>
  //           </div>
  //         </div>
  //       </motion.div>
  //     ))}
  //     {/* Medical Disclaimer */}
  //     <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mt-6">
  //       <div className="flex items-start space-x-3">
  //         <Icon name="AlertCircle" size={16} className="text-gray-500 mt-1" />
  //         <div>
  //           <h4 className="font-medium text-gray-900 mb-1 text-sm">
  //             Medical Disclaimer
  //           </h4>
  //           <p className="text-xs text-gray-600">
  //             HealthMate provides health information and tools but does not
  //             replace professional medical advice. Always consult with qualified
  //             healthcare providers for medical decisions.
  //           </p>
  //           <button className="text-blue-600 text-xs hover:underline mt-1">
  //             Read Full Disclaimer
  //           </button>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
};

export default TrustBadges;
