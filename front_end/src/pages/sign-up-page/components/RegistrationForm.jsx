import React, { useState } from "react";
import { motion } from "framer-motion";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { Checkbox } from "../../../components/ui/Checkbox";
import Icon from "../../../components/AppIcon";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    ageRange: "",
    gender: "",
    healthInterests: [],
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const [isAgreed, setIsAgreed] = useState(false);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password?.length >= 8) strength++;
    if (/[A-Z]/?.test(password)) strength++;
    if (/[a-z]/?.test(password)) strength++;
    if (/[0-9]/?.test(password)) strength++;
    if (/[^A-Za-z0-9]/?.test(password)) strength++;
    setPasswordStrength(strength);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "password") {
      checkPasswordStrength(value);
    }
  };

  const handleHealthInterestChange = (interest, checked) => {
    setFormData((prev) => ({
      ...prev,
      healthInterests: checked
        ? [...prev?.healthInterests, interest]
        : prev?.healthInterests?.filter((i) => i !== interest),
    }));
  };

  const handleSocialLogin = (provider) => {
    console.log(`Logging in with ${provider}...`);
  };

  // const handleSubmit = (e) => {
  //   e?.preventDefault();
  //   console.log("Registration submitted:", formData);
  //   console.log("Registration submitted:", formData);
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("✅ Registration successful!");
        window.location.href = "/dashboard";
        console.log(data);
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Something went wrong. Please try again.");
    }
  };

  const strengthColors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-green-500",
  ];
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

  const healthInterests = [
    "Chronic Condition Management",
    "Preventive Care",
    "Fitness Tracking",
    "Family Health Monitoring",
    "Mental Wellness",
    "Nutrition Planning",
  ];

  return (
    <div className="space-y-6">
      {/* Social Login Options */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            variant="outline"
            onClick={() => handleSocialLogin("Google")}
            className="flex items-center justify-center space-x-3 py-3 border-2 border-gray-200 hover:text-black hover:border-blue-300 hover:bg-blue-50 transition-all duration-300"
          >
            <Icon name="Chrome" size={20} className="text-red-500" />
            <span>Continue with Google</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => handleSocialLogin("Apple")}
            className="flex items-center justify-center space-x-3 py-3 border-2 hover:text-black border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
          >
            <Icon name="Apple" size={20} className="text-gray-800" />
            <span>Continue with Apple</span>
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <hr className="flex-1 border-gray-300" />
          <span className="text-gray-500 text-sm">or continue with email</span>
          <hr className="flex-1 border-gray-300" />
        </div>
      </div>
      {/* Progressive Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Essential Information */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Essential Information
          </h3>
          <Input
            type="text"
            placeholder="Enter your full name"
            value={formData?.name || ""}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="w-full border-gray-300"
            required
          />

          <Input
            type="email"
            placeholder="Enter your email address"
            value={formData?.email}
            onChange={(e) => handleInputChange("email", e?.target?.value)}
            className="w-full border-gray-300"
            required
          />

          <div className="space-y-2">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                value={formData?.password}
                onChange={(e) =>
                  handleInputChange("password", e?.target?.value)
                }
                className="w-full pr-12 border-gray-300"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <Icon name={showPassword ? "EyeOff" : "Eye"} size={20} />
              </button>
            </div>

            {/* Password Strength Indicator */}
            {formData?.password && (
              <div className="space-y-2">
                <div className="flex space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded ${
                        i < passwordStrength
                          ? strengthColors?.[passwordStrength - 1]
                          : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  Strength:{" "}
                  <span
                    className={
                      passwordStrength >= 3 ? "text-green-600" : "text-red-600"
                    }
                  >
                    {strengthLabels?.[passwordStrength - 1] || "Very Weak"}
                  </span>
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={formData?.ageRange}
              onChange={(e) => handleInputChange("ageRange", e?.target?.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select Age Range</option>
              <option value="18-24">18-24 years</option>
              <option value="25-34">25-34 years</option>
              <option value="35-44">35-44 years</option>
              <option value="45-54">45-54 years</option>
              <option value="55-64">55-64 years</option>
              <option value="65+">65+ years</option>
            </select>

            <select
              value={formData?.gender}
              onChange={(e) => handleInputChange("gender", e?.target?.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>
        </motion.div>

        {/* Step 2: Health Profile (Optional) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Health Interests (Optional)
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Select areas of interest for personalized recommendations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {healthInterests?.map((interest) => (
              <label
                key={interest}
                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 cursor-pointer"
              >
                <Checkbox
                  checked={formData?.healthInterests?.includes(interest)}
                  onChange={(e) =>
                    handleHealthInterestChange(interest, e.target.checked)
                  }
                />

                <span className="text-sm text-gray-700">{interest}</span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Agreement & Submit */}
        <div className="space-y-4">
          <label className="flex items-start space-x-3">
            <Checkbox
              className="mt-1"
              checked={isAgreed}
              onChange={(e) => setIsAgreed(e.target.checked)}
              required
            />

            <div className="text-sm text-gray-600">
              I agree to the{" "}
              <button type="button" className="text-blue-600 hover:underline">
                Terms of Service
              </button>{" "}
              and{" "}
              <button type="button" className="text-blue-600 hover:underline">
                Privacy Policy
              </button>
              . I understand my health data will be encrypted and protected.
            </div>
          </label>

          <Button
            type="submit"
            variant="default"
            className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold"
          >
            <Icon name="Heart" size={20} className="mr-2" />
            Create My Health Profile
          </Button>
        </div>
      </form>
      {/* Email Verification Preview */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Mail" size={20} className="text-blue-600 mt-1" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">Next Steps</h4>
            <p className="text-blue-800 text-sm">
              After registration, we'll send a verification email to secure your
              account. Check your inbox and click the verification link to
              complete setup.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
