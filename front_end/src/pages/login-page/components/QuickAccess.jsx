import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const QuickAccess = () => {
  const quickAccessItems = [
    {
      icon: "Activity",
      title: "Recent Health Check",
      description: "View your latest symptom assessment",
      value: "3 days ago",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: "TrendingUp",
      title: "Health Progress",
      description: "Check your wellness journey",
      value: "+12% this week",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: "Calendar",
      title: "Next Reminder",
      description: "Upcoming health task",
      value: "Today, 3:00 PM",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const recentAssessments = [
    {
      condition: "Headache Assessment",
      date: "2 days ago",
      result: "Low Risk",
    },
    { condition: "Sleep Quality Check", date: "1 week ago", result: "Good" },
    { condition: "Stress Level", date: "1 week ago", result: "Moderate" },
  ];

  // return (
  //   <div className="space-y-6">
  //     {/* Quick Access Cards */}
  //     <div className="space-y-4">
  //       <h3 className="text-lg font-semibold text-gray-900">Quick Access</h3>

  //       {quickAccessItems?.map((item, index) => (
  //         <motion.div
  //           key={index}
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ delay: index * 0.1 }}
  //           className={`${item?.bgColor} border border-opacity-20 rounded-xl p-4 transition-all duration-300 hover:shadow-md cursor-pointer`}
  //         >
  //           <div className="flex items-center space-x-3">
  //             <div
  //               className={`w-10 h-10 ${item?.bgColor} rounded-lg flex items-center justify-center`}
  //             >
  //               <Icon name={item?.icon} size={20} className={item?.color} />
  //             </div>
  //             <div className="flex-1">
  //               <div className="flex items-center justify-between">
  //                 <h4 className="font-semibold text-gray-900 text-sm">
  //                   {item?.title}
  //                 </h4>
  //                 <span className={`text-sm font-medium ${item?.color}`}>
  //                   {item?.value}
  //                 </span>
  //               </div>
  //               <p className="text-xs text-gray-600 mt-1">
  //                 {item?.description}
  //               </p>
  //             </div>
  //           </div>
  //         </motion.div>
  //       ))}
  //     </div>
  //     {/* Recent Assessments */}
  //     <div className="bg-white border border-gray-200 rounded-xl p-4">
  //       <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
  //         <Icon name="FileText" size={16} className="mr-2 text-blue-600" />
  //         Recent Health Assessments
  //       </h4>

  //       <div className="space-y-3">
  //         {recentAssessments?.map((assessment, index) => (
  //           <motion.div
  //             key={index}
  //             initial={{ opacity: 0, x: 20 }}
  //             animate={{ opacity: 1, x: 0 }}
  //             transition={{ delay: 0.3 + index * 0.1 }}
  //             className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
  //           >
  //             <div>
  //               <p className="text-sm font-medium text-gray-900">
  //                 {assessment?.condition}
  //               </p>
  //               <p className="text-xs text-gray-500">{assessment?.date}</p>
  //             </div>
  //             <span
  //               className={`text-xs px-2 py-1 rounded-full ${
  //                 assessment?.result === "Low Risk"
  //                   ? "bg-green-100 text-green-700"
  //                   : assessment?.result === "Good"
  //                   ? "bg-blue-100 text-blue-700"
  //                   : "bg-yellow-100 text-yellow-700"
  //               }`}
  //             >
  //               {assessment?.result}
  //             </span>
  //           </motion.div>
  //         ))}
  //       </div>

  //       <button className="w-full text-center text-blue-600 hover:text-blue-700 text-sm font-medium mt-3 transition-colors duration-300">
  //         View All Assessments
  //       </button>
  //     </div>
  //     {/* Health Tips */}
  //     <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-200 rounded-xl p-4">
  //       <div className="flex items-start space-x-3">
  //         <Icon name="Lightbulb" size={20} className="text-blue-600 mt-1" />
  //         <div>
  //           <h4 className="font-semibold text-blue-900 mb-1">
  //             Daily Health Tip
  //           </h4>
  //           <p className="text-blue-800 text-sm">
  //             Stay hydrated! Drinking 8 glasses of water daily can improve your
  //             energy levels and help maintain optimal body functions.
  //           </p>
  //           <button className="text-blue-600 text-xs hover:underline mt-2">
  //             Read More Tips
  //           </button>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
};

export default QuickAccess;
