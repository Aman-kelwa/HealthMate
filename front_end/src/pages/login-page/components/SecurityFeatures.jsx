import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const SecurityFeatures = () => {
  const securityFeatures = [
    {
      icon: "Shield",
      title: "Session Security",
      description: "Your login session is protected with advanced encryption",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: "Lock",
      title: "Two-Factor Authentication",
      description: "Add an extra layer of security to your account",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      badge: "Recommended",
    },
    {
      icon: "Eye",
      title: "Login Monitoring",
      description: "We monitor for suspicious login attempts",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: "Clock",
      title: "Last Login",
      description: "Track your account access history",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      info: "Last login: 2 days ago",
    },
  ];

  // return (
  //   <div className="space-y-4">
  //     <h3 className="text-lg font-semibold text-gray-900 mb-4">
  //       Account Security
  //     </h3>
  //     {securityFeatures?.map((feature, index) => (
  //       <motion.div
  //         key={index}
  //         initial={{ opacity: 0, x: -20 }}
  //         animate={{ opacity: 1, x: 0 }}
  //         transition={{ delay: index * 0.1 }}
  //         className={`${feature?.bgColor} border border-opacity-20 rounded-xl p-4 transition-all duration-300 hover:shadow-md relative`}
  //       >
  //         {feature?.badge && (
  //           <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
  //             {feature?.badge}
  //           </div>
  //         )}

  //         <div className="flex items-start space-x-3">
  //           <div
  //             className={`w-10 h-10 ${feature?.bgColor} rounded-lg flex items-center justify-center`}
  //           >
  //             <Icon name={feature?.icon} size={20} className={feature?.color} />
  //           </div>
  //           <div>
  //             <h4 className="font-semibold text-gray-900 mb-1">
  //               {feature?.title}
  //             </h4>
  //             <p className="text-sm text-gray-600 mb-2">
  //               {feature?.description}
  //             </p>
  //             {feature?.info && (
  //               <p className="text-xs text-gray-500 bg-white bg-opacity-50 px-2 py-1 rounded">
  //                 {feature?.info}
  //               </p>
  //             )}
  //           </div>
  //         </div>
  //       </motion.div>
  //     ))}
  //     {/* Security Score */}
  //     <div className="bg-white border border-gray-200 rounded-xl p-4 mt-4">
  //       <div className="flex items-center justify-between mb-3">
  //         <h4 className="font-semibold text-gray-900">
  //           Account Security Score
  //         </h4>
  //         <span className="text-2xl font-bold text-green-600">85%</span>
  //       </div>

  //       <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
  //         <motion.div
  //           className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
  //           initial={{ width: 0 }}
  //           animate={{ width: "85%" }}
  //           transition={{ duration: 1, delay: 0.5 }}
  //         />
  //       </div>

  //       <div className="text-xs text-gray-600 space-y-1">
  //         <p>✓ Strong password</p>
  //         <p>✓ Email verified</p>
  //         <p>⚠ Consider enabling 2FA</p>
  //       </div>
  //     </div>
  //   </div>
  // );
};

export default SecurityFeatures;
