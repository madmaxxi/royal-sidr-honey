import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "What makes Sidr honey different from regular honey?",
      answer: "Sidr honey comes from bees that feed exclusively on the nectar of Sidr (Ziziphus) trees. This gives it unique therapeutic properties, a distinctive taste, and higher levels of antioxidants compared to regular honey. It's considered one of the world's finest honeys due to its purity and medicinal benefits."
    },
    {
      question: "How can I verify the authenticity of your Sidr honey?",
      answer: "Every jar comes with a lab certificate verifying its purity and authenticity. We also provide traceability information showing the exact location and date of harvest. You can perform simple tests at home: pure Sidr honey crystallizes slowly, has a thick consistency, and doesn't dissolve quickly in water."
    },
    {
      question: "What are the health benefits of Sidr honey?",
      answer: "Sidr honey offers numerous health benefits including boosting immunity, improving digestive health, supporting heart health, providing natural energy, and having anti-inflammatory properties. It's also excellent for wound healing and skin care due to its antibacterial properties."
    },
    {
      question: "How should I store Sidr honey?",
      answer: "Store your Sidr honey in a cool, dry place away from direct sunlight. Keep the lid tightly closed to prevent moisture absorption. Properly stored honey can last indefinitely. If it crystallizes, simply warm it gently in a water bath to return it to liquid form."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 25 countries worldwide. International orders are carefully packaged to ensure the honey arrives in perfect condition. Shipping times vary by destination, typically 7-14 business days. All necessary export certifications are included."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day money-back guarantee. If you're not completely satisfied with your purchase, contact us within 30 days for a full refund. The honey should be in its original condition. Return shipping costs are covered by us for quality-related issues."
    },
    {
      question: "How much Sidr honey should I consume daily?",
      answer: "For general wellness, 1-2 tablespoons daily is recommended, preferably on an empty stomach in the morning. For therapeutic purposes, consult with a healthcare professional. Children under 1 year should not consume honey due to the risk of botulism."
    },
    {
      question: "Is your honey raw and unprocessed?",
      answer: "Yes, our Sidr honey is completely raw and unprocessed. We use traditional harvesting methods and minimal filtering to preserve all natural enzymes, pollen, and beneficial compounds. No heat treatment or artificial processing is applied."
    },
    {
      question: "What payment methods do you accept?",
      answer: "For Pakistan orders, we accept cash on delivery (COD), bank transfers, and online payments. For international orders, we accept major credit cards, PayPal, and wire transfers. All transactions are secure and encrypted."
    },
    {
      question: "Can I visit your facility or meet the beekeepers?",
      answer: "We welcome visitors who are genuinely interested in our honey production process. Please contact us in advance to arrange a visit to our facilities or meet with our partner beekeepers. This helps us maintain transparency and build trust with our customers."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="w-8 h-8 text-primary mr-3" />
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our Sidr honey, shipping, and health benefits.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-border hover:honey-shadow transition-shadow duration-300">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors duration-200 rounded-lg"
                  >
                    <h3 className="text-lg font-semibold text-foreground pr-4">
                      {faq.question}
                    </h3>
                    {openFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </button>
                  
                  {openFAQ === index && (
                    <div className="px-6 pb-6">
                      <div className="border-t border-border pt-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Still have questions section */}
        <div className="mt-16 bg-muted rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground font-serif mb-4">
            Still Have Questions?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our customer support team is here to help! Get in touch with us through WhatsApp, 
            phone, or email for personalized assistance.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 honey-gradient rounded-full flex items-center justify-center mb-3">
                <span className="text-white text-xl">📱</span>
              </div>
              <h4 className="font-semibold text-foreground mb-1">WhatsApp</h4>
              <p className="text-sm text-muted-foreground">+92-318-0539694</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 honey-gradient rounded-full flex items-center justify-center mb-3">
                <span className="text-white text-xl">📧</span>
              </div>
              <h4 className="font-semibold text-foreground mb-1">Email</h4>
              <p className="text-sm text-muted-foreground">royalsidrh@gmail.com</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 honey-gradient rounded-full flex items-center justify-center mb-3">
                <span className="text-white text-xl">⏰</span>
              </div>
              <h4 className="font-semibold text-foreground mb-1">Response Time</h4>
              <p className="text-sm text-muted-foreground">Within 2 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

