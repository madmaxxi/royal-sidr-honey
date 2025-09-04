import React from 'react';
import { Heart, Shield, Zap, Brain, Droplets, Leaf } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const HealthBenefits = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Heart Health",
      description: "Rich in antioxidants that support cardiovascular health and help reduce cholesterol levels.",
      color: "text-red-500"
    },
    {
      icon: Shield,
      title: "Immune Boost",
      description: "Natural antibacterial and antiviral properties strengthen your immune system naturally.",
      color: "text-blue-500"
    },
    {
      icon: Zap,
      title: "Energy & Vitality",
      description: "Natural sugars provide sustained energy without the crash of processed sweeteners.",
      color: "text-yellow-500"
    },
    {
      icon: Brain,
      title: "Mental Clarity",
      description: "Supports brain function and cognitive performance with essential nutrients and minerals.",
      color: "text-purple-500"
    },
    {
      icon: Droplets,
      title: "Digestive Health",
      description: "Soothes digestive issues and promotes healthy gut bacteria for better digestion.",
      color: "text-green-500"
    },
    {
      icon: Leaf,
      title: "Anti-Inflammatory",
      description: "Natural anti-inflammatory compounds help reduce inflammation throughout the body.",
      color: "text-emerald-500"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif mb-4">
            Health Benefits of Sidr Honey
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Sidr honey has been treasured for centuries for its remarkable healing properties. 
            Modern science confirms what traditional medicine has long known about this liquid gold.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <Card key={index} className="honey-hover border-border hover:honey-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className={`w-6 h-6 ${benefit.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Scientific backing */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground font-serif mb-4">
                Scientifically Proven Benefits
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Multiple peer-reviewed studies have confirmed the therapeutic properties of Sidr honey. 
                Research shows it contains higher levels of antioxidants, minerals, and beneficial compounds 
                compared to regular honey varieties.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 honey-gradient rounded-full"></div>
                  <span className="text-foreground">Higher antioxidant activity than Manuka honey</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 honey-gradient rounded-full"></div>
                  <span className="text-foreground">Rich in phenolic compounds and flavonoids</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 honey-gradient rounded-full"></div>
                  <span className="text-foreground">Contains essential amino acids and minerals</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 honey-gradient rounded-full"></div>
                  <span className="text-foreground">Antimicrobial properties against harmful bacteria</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/src/assets/product-1.jpg" 
                alt="Pure Sidr honey with natural ingredients" 
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>

        {/* Usage recommendations */}
        <div className="mt-12 bg-muted rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-foreground font-serif text-center mb-8">
            How to Use Sidr Honey
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 honey-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Daily Wellness</h4>
              <p className="text-sm text-muted-foreground">
                Take 1-2 tablespoons daily on empty stomach for optimal health benefits
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 honey-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Natural Sweetener</h4>
              <p className="text-sm text-muted-foreground">
                Replace sugar in tea, coffee, or recipes for a healthier alternative
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 honey-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Topical Use</h4>
              <p className="text-sm text-muted-foreground">
                Apply directly to skin for wound healing and skincare benefits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthBenefits;

