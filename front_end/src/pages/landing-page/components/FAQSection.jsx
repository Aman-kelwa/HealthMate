import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const FAQSection = () => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqCategories = [
    { id: "general", label: "General", icon: "HelpCircle" },
    { id: "health", label: "Health & Safety", icon: "Heart" },
    { id: "technical", label: "Technical", icon: "Settings" },
    { id: "billing", label: "Billing", icon: "CreditCard" },
  ];

  const faqs = {
    general: [
      {
        question: "What is DoctorAI and how does it work?",
        answer: `DoctorAI is an AI-powered health companion that helps you understand symptoms, track your health, and make informed decisions about your wellbeing.

Our system uses advanced machine learning algorithms trained on peer-reviewed medical literature to analyze your symptoms and provide personalized health insights. Simply describe your symptoms in natural language, and our AI will ask relevant follow-up questions to provide accurate assessments and recommendations.`,
      },
      {
        question: "Is DoctorAI suitable for all ages?",
        answer: `DoctorAI is designed for adults aged 18 and above. For users under 18, we recommend parental supervision and consultation with pediatric healthcare providers.

Our Family Plan includes specialized pediatric health tracking features that can be used by parents to monitor their children's health with appropriate medical oversight.`,
      },
      {
        question: "How accurate is the AI analysis?",
        answer: `Our AI system maintains a 94.2% diagnostic accuracy rate in clinical validation studies. However, it's important to understand that DoctorAI provides health insights and educational information, not medical diagnoses.

The AI is continuously updated with the latest medical research and validated by board-certified physicians. All recommendations include confidence scores to help you understand the reliability of the analysis.`,
      },
      {
        question: "Can I use DoctorAI in emergency situations?",
        answer: `No, DoctorAI should never be used for medical emergencies. If you're experiencing a medical emergency, call emergency services immediately (911 in the US).

DoctorAI is designed for non-urgent health concerns and preventive care. Our system will alert you if your symptoms suggest the need for immediate medical attention.`,
      },
    ],
    health: [
      {
        question: "Is DoctorAI a replacement for my doctor?",
        answer: `Absolutely not. DoctorAI is designed to complement, not replace, professional medical care. We encourage regular check-ups with your healthcare provider and always recommend consulting with medical professionals for diagnosis and treatment.

DoctorAI helps you prepare for doctor visits with detailed symptom histories and can help you understand when to seek medical care, but it cannot replace the expertise of trained healthcare professionals.`,
      },
      {
        question: "What types of symptoms can DoctorAI analyze?",
        answer: `DoctorAI can analyze a wide range of common symptoms including:

• Physical symptoms (headaches, fatigue, pain, digestive issues)
• Mental health concerns (anxiety, mood changes, sleep issues)
• Skin conditions and changes
• Respiratory symptoms
• General wellness concerns

However, we cannot analyze symptoms requiring physical examination, laboratory tests, or imaging studies.`,
      },
      {
        question: "How does DoctorAI handle mental health concerns?",
        answer: `DoctorAI includes mental health assessment capabilities and can help identify patterns related to mood, anxiety, and stress. However, mental health is complex and often requires professional intervention.

If you're experiencing severe mental health symptoms, thoughts of self-harm, or crisis situations, please contact a mental health professional or crisis hotline immediately. DoctorAI will provide appropriate resources and recommendations for professional care.`,
      },
      {
        question: "Can DoctorAI help with chronic conditions?",
        answer: `Yes, DoctorAI is excellent for tracking chronic conditions and identifying patterns in symptoms over time. Our system can help you:

• Monitor symptom trends and triggers
• Track medication effectiveness
• Prepare detailed reports for your healthcare provider
• Identify potential complications early

However, management of chronic conditions should always be done in partnership with your healthcare team.`,
      },
    ],
    technical: [
      {
        question: "What devices and platforms does DoctorAI support?",
        answer: `DoctorAI is available on:

• Web browsers (Chrome, Firefox, Safari, Edge)
• iOS mobile app (iPhone and iPad)
• Android mobile app
• Progressive Web App for offline access

All your data syncs seamlessly across devices, so you can access your health information anywhere.`,
      },
      {
        question: "Does DoctorAI work offline?",
        answer: `DoctorAI offers limited offline functionality through our Progressive Web App. You can:

• View previously loaded health data
• Access basic symptom tracking features
• Review past reports and insights

Full AI analysis requires an internet connection, but your data will sync automatically when you're back online.`,
      },
      {
        question: "How do I export my health data?",
        answer: `You can export your health data in multiple formats:

• PDF reports for doctor visits
• CSV files for spreadsheet analysis
• JSON format for technical users
• Direct sharing with healthcare providers

Go to Settings > Data Export to access these options. Premium users have access to all export formats, while Basic users can export PDF reports.`,
      },
      {
        question: "Can I integrate DoctorAI with other health apps?",
        answer: `Yes, DoctorAI integrates with popular health platforms:

• Apple Health (iOS)
• Google Fit (Android)
• Fitbit and other wearable devices
• Electronic Health Record systems (Premium feature)

These integrations help provide a more complete picture of your health by combining data from multiple sources.`,
      },
    ],
    billing: [
      {
        question: "How does the free trial work?",
        answer: `All paid plans include a 14-day free trial with full access to premium features. You can:• Cancel anytime during the trial without charges• Downgrade to the free Basic plan• Continue with your chosen paid planWe'll send reminders before your trial ends, and you can manage your subscription anytime in your account settings.`,
      },
      {
        question: "Can I change or cancel my subscription?",
        answer: `Yes, you have full control over your subscription:

• Upgrade or downgrade plans anytime
• Cancel with no cancellation fees
• Access your data even after cancellation
• Reactivate your account anytime

Changes take effect at your next billing cycle, and you'll continue to have access to paid features until then.`,
      },
      {
        question: "Do you offer refunds?",
        answer: `Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not satisfied for any reason, contact our support team within 30 days of your purchase for a full refund.

Refunds are processed within 5-7 business days to your original payment method.`,
      },
      {
        question: "Are there any hidden fees?",
        answer: `No, we believe in transparent pricing. The price you see is what you pay - no setup fees, no hidden charges, no surprise costs.

The only additional charges might be:
• Taxes based on your location
• Currency conversion fees from your bank (for international users)

All features included in your plan are available at no extra cost.`,
      },
    ],
  };

  const handleFAQToggle = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get answers to common questions about DoctorAI's features, safety,
            and how it can help improve your health journey
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Category Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-medical p-6 sticky top-8">
              <h3 className="font-bold text-foreground mb-4">Categories</h3>
              <div className="space-y-2">
                {faqCategories?.map((category) => (
                  <button
                    key={category?.id}
                    onClick={() => {
                      setActiveCategory(category?.id);
                      setOpenFAQ(0);
                    }}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-all ${
                      activeCategory === category?.id
                        ? "bg-primary text-white"
                        : "text-muted-foreground hover:text-foreground hover:bg-gray-50"
                    }`}
                  >
                    <Icon name={category?.icon} size={20} />
                    <span className="font-medium">{category?.label}</span>
                  </button>
                ))}
              </div>

              {/* Contact Support */}
              <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon
                    name="MessageCircle"
                    size={16}
                    className="text-blue-600"
                  />
                  <span className="text-sm font-medium text-blue-800">
                    Need More Help?
                  </span>
                </div>
                <p className="text-xs text-blue-700 mb-3">
                  Can't find what you're looking for? Our support team is here
                  to help.
                </p>
                <button className="text-xs text-blue-600 hover:text-blue-800 font-medium">
                  Contact Support →
                </button>
              </div>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl">
              {/* Category Header */}
              <div className="p-6 border-b border-border">
                <div className="flex items-center space-x-3">
                  <Icon
                    name={
                      faqCategories?.find((cat) => cat?.id === activeCategory)
                        ?.icon || "HelpCircle"
                    }
                    size={24}
                    className="text-primary"
                  />
                  <h3 className="text-xl font-bold text-foreground">
                    {
                      faqCategories?.find((cat) => cat?.id === activeCategory)
                        ?.label
                    }{" "}
                    Questions
                  </h3>
                </div>
              </div>

              {/* FAQ Items */}
              <div className="p-6">
                <div className="space-y-4">
                  {faqs?.[activeCategory]?.map((faq, index) => (
                    <div
                      key={index}
                      className="border border-border rounded-lg"
                    >
                      <button
                        onClick={() => handleFAQToggle(index)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-semibold text-foreground pr-4">
                          {faq?.question}
                        </span>
                        <Icon
                          name={openFAQ === index ? "ChevronUp" : "ChevronDown"}
                          size={20}
                          className="text-muted-foreground flex-shrink-0"
                        />
                      </button>

                      {openFAQ === index && (
                        <div className="px-4 pb-4 border-t border-border">
                          <div className="pt-4 text-muted-foreground whitespace-pre-line leading-relaxed">
                            {faq?.answer}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-medical text-center">
                <Icon
                  name="Clock"
                  size={32}
                  className="text-primary mx-auto mb-3"
                />
                <div className="text-2xl font-bold text-foreground mb-1">
                  &lt; 2 min
                </div>
                <div className="text-sm text-muted-foreground">
                  Average response time
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-medical text-center">
                <Icon
                  name="Users"
                  size={32}
                  className="text-success mx-auto mb-3"
                />
                <div className="text-2xl font-bold text-foreground mb-1">
                  98%
                </div>
                <div className="text-sm text-muted-foreground">
                  Customer satisfaction
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-medical text-center">
                <Icon
                  name="MessageSquare"
                  size={32}
                  className="text-accent mx-auto mb-3"
                />
                <div className="text-2xl font-bold text-foreground mb-1">
                  24/7
                </div>
                <div className="text-sm text-muted-foreground">
                  Support availability
                </div>
              </div>
            </div>

            {/* Still Have Questions */}
            <div className="mt-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 text-center">
              <Icon
                name="HelpCircle"
                size={48}
                className="text-primary mx-auto mb-4"
              />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Still Have Questions?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Our friendly support team is available 24/7 to help you get the
                most out of DoctorAI. We're here to ensure you have the best
                possible health tracking experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="inline-flex items-center space-x-2 bg-white text-primary px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  <Icon name="Mail" size={20} />
                  <span>Email Support</span>
                </button>
                <button className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  <Icon name="MessageCircle" size={20} />
                  <span>Live Chat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
