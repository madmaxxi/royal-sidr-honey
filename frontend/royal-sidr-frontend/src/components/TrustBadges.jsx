import React from 'react';
import { Shield, Award, Truck, RefreshCw, Users, Globe } from 'lucide-react';

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "100% Pure & Natural",
      description: "No additives, preservatives, or artificial ingredients"
    },
    {
      icon: Award,
      title: "Lab Certified",
      description: "Third-party tested for purity and quality assurance"
    },
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free delivery on orders above PKR 2,000 in Pakistan"
    },
    {
      icon: RefreshCw,
      title: "30-Day Return",
      description: "Money-back guarantee if not completely satisfied"
    },
    {
      icon: Users,
      title: "10,000+ Customers",
      description: "Trusted by families across Pakistan and worldwide"
    },
    {
      icon: Globe,
      title: "Global Export",
      description: "Shipping to 25+ countries with proper certifications"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif mb-4">
            Why Choose Royal Sidr Honey?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're committed to delivering the highest quality Sidr honey with complete transparency and trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {badges.map((badge, index) => {
            const IconComponent = badge.icon;
            return (
              <div 
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border honey-hover hover:honey-shadow"
              >
                <div className="w-16 h-16 honey-gradient rounded-full flex items-center justify-center mb-4">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {badge.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-16 bg-muted rounded-2xl p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-sm text-muted-foreground">Pure & Natural</p>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">10K+</div>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">25+</div>
              <p className="text-sm text-muted-foreground">Countries Served</p>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">5★</div>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;

