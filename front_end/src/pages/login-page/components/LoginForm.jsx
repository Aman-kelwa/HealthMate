import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { Checkbox } from "../../../components/ui/Checkbox";
import Icon from "../../../components/AppIcon";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSocialLogin = (provider) => {
    console.log(`Logging in with ${provider}...`);
  };

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     window.location.href = "/login";
  //   }
  // }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid credentials ❌");
        return;
      }

      // ✅ Save JWT token and user info
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", formData.email);
      console.log("Token:", data.token);

      // 🚀 Redirect to your dashboard or home page
      window.location.href = "/dashboard"; // change route as per your app
    } catch (err) {
      console.error("Login Error:", err);
      alert("⚠️ Something went wrong. Please try again later.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    window.location.href = "/login";
  };

  const handlePasswordReset = (e) => {
    e?.preventDefault();
    console.log("Password reset requested for:", resetEmail);
    setShowForgotPassword(false);
  };

  const suggestEmailDomain = (email) => {
    const commonDomains = [
      "gmail.com",
      "yahoo.com",
      "hotmail.com",
      "outlook.com",
    ];
    const atIndex = email?.indexOf("@");
    if (atIndex > 0) {
      const domain = email?.substring(atIndex + 1);
      const suggestion = commonDomains?.find((d) =>
        d?.startsWith(domain?.toLowerCase())
      );
      return suggestion && suggestion !== domain ? suggestion : null;
    }
    return null;
  };

  const emailSuggestion = suggestEmailDomain(formData?.email);

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-600">Sign in to access your health dashboard</p>
      </div>
      {/* Social Login Options */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            variant="outline"
            onClick={() => handleSocialLogin("Google")}
            className="flex items-center justify-center space-x-3 py-3 border-2 border-gray-200 hover:border-blue-300 hover:text-black hover:bg-blue-50 transition-all duration-300"
          >
            <Icon name="Chrome" size={20} className="text-red-500" />
            <span>Continue with Google</span>
          </Button>

          <Button
            variant="outline"
            onClick={() => handleSocialLogin("Apple")}
            className="flex items-center justify-center space-x-3 py-3 border-2 border-gray-200 hover:border-gray-400 hover:text-black hover:bg-gray-50 transition-all duration-300"
          >
            <Icon name="Apple" size={20} className="text-gray-800" />
            <span>Continue with Apple</span>
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <hr className="flex-1 border-gray-300" />
          <span className="text-gray-500 text-sm">or sign in with email</span>
          <hr className="flex-1 border-gray-300" />
        </div>
      </div>
      {/* Login Form */}
      {!showForgotPassword ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={formData?.email}
              onChange={(e) => handleInputChange("email", e?.target?.value)}
              className="w-full border-gray-300"
              required
            />
            {/* Email Domain Suggestion */}
            {emailSuggestion && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() =>
                  handleInputChange(
                    "email",
                    formData?.email?.split("@")?.[0] + "@" + emailSuggestion
                  )
                }
                className="text-sm text-blue-600 hover:text-blue-700 transition-colors duration-300"
              >
                Did you mean: {formData?.email?.split("@")?.[0]}@
                {emailSuggestion}?
              </motion.button>
            )}
          </div>

          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={formData?.password}
              onChange={(e) => handleInputChange("password", e?.target?.value)}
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

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2">
              <Checkbox
                checked={formData?.rememberMe}
                onChange={(checked) => handleInputChange("rememberMe", checked)}
              />
              <span className="text-sm text-gray-600">Remember me</span>
              <div className="group relative">
                <Icon
                  name="Info"
                  size={14}
                  className="text-gray-400 ml-1 cursor-help"
                />
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  Stay signed in for 30 days
                </div>
              </div>
            </label>

            <button
              type="button"
              onClick={() => setShowForgotPassword(true)}
              className="text-sm text-blue-600 hover:text-blue-700 transition-colors duration-300"
            >
              Forgot Password?
            </button>
          </div>

          <Button
            type="submit"
            variant="default"
            className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 text-white py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold"
          >
            <Icon name="LogIn" size={20} className="mr-2" />
            Sign In
          </Button>
        </form>
      ) : (
        /* Password Reset Form */
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onSubmit={handlePasswordReset}
          className="space-y-4"
        >
          <div className="text-center mb-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Reset Password
            </h3>
            <p className="text-gray-600 text-sm">
              Enter your email address and we'll send you a link to reset your
              password.
            </p>
          </div>
          <Input
            type="email"
            placeholder="Enter your email address"
            value={resetEmail}
            onChange={(e) => setResetEmail(e?.target?.value)}
            className="w-full"
            required
          />
          <div className="flex space-x-3">
            <Button
              type="submit"
              variant="default"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl"
            >
              Send Reset Link
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowForgotPassword(false)}
              className="flex-1 py-3 rounded-xl"
            >
              Back to Login
            </Button>
          </div>
          {/* Password Reset Preview */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-4">
            <div className="flex items-start space-x-3">
              <Icon name="Mail" size={20} className="text-blue-600 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-1">
                  Email Preview
                </h4>
                <p className="text-blue-800 text-sm">
                  We'll send a secure password reset link to your email. The
                  link will expire in 1 hour for security.
                </p>
              </div>
            </div>
          </div>
        </motion.form>
      )}
      {/* Error Handling Helper */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <h4 className="font-medium text-gray-900 mb-2 text-sm">
          Having trouble signing in?
        </h4>
        <div className="space-y-1 text-xs text-gray-600">
          <p>• Check if your email and password are correct</p>
          <p>• Make sure your account is verified</p>
          <p>• Try clearing your browser cache</p>
          <p>• Contact support if you're still having issues</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
