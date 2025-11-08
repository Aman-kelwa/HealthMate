import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const TrustSection = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const privacyFeatures = [
    {
      icon: "Shield",
      title: "HIPAA Compliance",
      description:
        "Full compliance with Health Insurance Portability and Accountability Act",
      details:
        "All health data is encrypted, stored securely, and access is strictly controlled according to HIPAA regulations.",
    },
    {
      icon: "Lock",
      title: "End-to-End Encryption",
      description:
        "Military-grade AES-256 encryption for all data transmission and storage",
      details:
        "Your health information is encrypted both in transit and at rest, ensuring maximum security.",
    },
    {
      icon: "Eye",
      title: "Privacy by Design",
      description: "Built with privacy as the foundation, not an afterthought",
      details:
        "We collect only necessary health data and never share personal information with third parties.",
    },
    {
      icon: "UserCheck",
      title: "Data Ownership",
      description:
        "You own your health data and can export or delete it anytime",
      details:
        "Complete control over your health information with easy export and deletion options.",
    },
  ];

  const certifications = [
    {
      name: "HIPAA Compliant",
      icon: "Shield",
      description:
        "Health Insurance Portability and Accountability Act certified",
    },
    {
      name: "SOC 2 Type II",
      icon: "Award",
      description: "System and Organization Controls audit certification",
    },
    {
      name: "ISO 27001",
      icon: "CheckCircle",
      description: "Information Security Management System certified",
    },
    {
      name: "GDPR Compliant",
      icon: "Globe",
      description: "General Data Protection Regulation compliant",
    },
  ];

  const accordionItems = [
    {
      question: "How is my health data protected?",
      answer: `Your health data is protected through multiple layers of security:
      
• End-to-end encryption using AES-256 standards
• HIPAA-compliant data centers with 24/7 monitoring
• Multi-factor authentication for account access
• Regular security audits and penetration testing
• Zero-knowledge architecture - we can't see your raw data`,
    },
    {
      question: "Who can access my health information?",
      answer: `Access to your health information is strictly controlled:
      
• Only you have access to your complete health profile
• Healthcare providers you explicitly authorize can view shared reports
• Our AI systems process anonymized, encrypted data only
• No third-party access without your explicit consent
• All access is logged and monitored for security`,
    },
    {
      question: "Is DoctorAI a replacement for medical care?",
      answer: `DoctorAI is designed to complement, not replace, professional medical care:
      
• We provide health insights and symptom analysis for educational purposes
• Always consult healthcare professionals for medical diagnosis and treatment
• Our AI recommendations are not medical advice
• We encourage regular check-ups with your healthcare provider
• Emergency situations require immediate medical attention`,
    },
    {
      question: "How accurate is the AI analysis?",
      answer: `Our AI system maintains high accuracy through rigorous development:
      
• 94.2% diagnostic accuracy in clinical validation studies
• Trained on peer-reviewed medical literature and clinical guidelines
• Continuously updated with latest medical research
• Validated by board-certified physicians
• Transparent confidence scores for all recommendations`,
    },
    {
      question: "Can I export my health data?",
      answer: `Yes, you have complete control over your health data:
      
• Export all data in standard formats (PDF, CSV, JSON)
• Share reports directly with healthcare providers
• Download complete health history anytime
• Delete your account and all data permanently
• No vendor lock-in - your data remains portable`,
    },
  ];

  const medicalDisclaimers = [
    {
      title: "Educational Purpose Only",
      content:
        "DoctorAI provides health information for educational purposes and should not be considered medical advice, diagnosis, or treatment recommendations.",
    },
    {
      title: "Professional Medical Care",
      content:
        "Always consult with qualified healthcare professionals for medical concerns. DoctorAI is not a substitute for professional medical care.",
    },
    {
      title: "Emergency Situations",
      content:
        "In case of medical emergencies, contact emergency services immediately. Do not rely on DoctorAI for urgent medical situations.",
    },
    {
      title: "Individual Variation",
      content:
        "Health recommendations may not be suitable for everyone. Individual medical conditions and circumstances vary significantly.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Your Health Data is Safe & Secure
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built with enterprise-grade security and medical-grade privacy
            standards to protect your most sensitive information
          </p>
        </div>

        {/* Privacy Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {privacyFeatures?.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-medical hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Icon name={feature?.icon} size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">
                {feature?.title}
              </h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {feature?.description}
              </p>
              <p className="text-xs text-muted-foreground">
                {feature?.details}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Security Certifications & Compliance
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div
                key={index}
                className="text-center p-6 bg-gray-50 rounded-xl"
              >
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={cert?.icon} size={32} className="text-success" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{cert?.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {cert?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Data Encryption Visualization */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                How We Protect Your Data
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Data Collection
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Minimal data collection with explicit consent
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Encryption
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      AES-256 encryption before transmission
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Secure Storage
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      HIPAA-compliant data centers with 24/7 monitoring
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Access Control
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Multi-factor authentication and role-based access
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-center">
                <Icon
                  name="Lock"
                  size={64}
                  className="text-primary mx-auto mb-4"
                />
                <h4 className="font-bold text-foreground mb-2">
                  Your Data is Encrypted
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  256-bit encryption ensures your health information remains
                  private and secure
                </p>
                <div className="bg-gray-100 p-3 rounded-lg font-mono text-xs text-gray-600 break-all">
                  aGVhbHRoX2RhdGFfZW5jcnlwdGVkX3dpdGhfYWVzMjU2
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Privacy & Security FAQ
          </h3>
          <div className="space-y-4">
            {accordionItems?.map((item, index) => (
              <div key={index} className="border border-border rounded-lg">
                <button
                  onClick={() =>
                    setActiveAccordion(activeAccordion === index ? -1 : index)
                  }
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-foreground">
                    {item?.question}
                  </span>
                  <Icon
                    name={
                      activeAccordion === index ? "ChevronUp" : "ChevronDown"
                    }
                    size={20}
                    className="text-muted-foreground"
                  />
                </button>
                {activeAccordion === index && (
                  <div className="px-4 pb-4">
                    <div className="text-muted-foreground whitespace-pre-line">
                      {item?.answer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Medical Disclaimers */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="AlertTriangle" size={24} className="text-yellow-600" />
            <h3 className="text-xl font-bold text-foreground">
              Important Medical Disclaimers
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {medicalDisclaimers?.map((disclaimer, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg border border-yellow-200"
              >
                <h4 className="font-semibold text-foreground mb-2">
                  {disclaimer?.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {disclaimer?.content}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-yellow-800 font-medium">
              Always consult with qualified healthcare professionals for medical
              advice, diagnosis, and treatment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
