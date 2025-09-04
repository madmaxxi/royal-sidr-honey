import React from 'react';
import { Shield, RefreshCw, Award, CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const GuaranteeSection = () => {
  const guarantees = [
    {
      icon: Shield,
      title: "100% Purity Guarantee",
      description: "Every jar is lab-tested for purity. If you're not satisfied with the quality, we'll refund your money.",
      highlight: "Lab Certified"
    },
    {
      icon: RefreshCw,
      title: "30-Day Money Back",
      description: "Try our honey risk-free for 30 days. If you're not completely satisfied, return it for a full refund.",
      highlight: "No Questions Asked"
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "We stand behind our products with a lifetime quality guarantee. Your satisfaction is our priority.",
      highlight: "Lifetime Support"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif mb-4">
            Our Promise to You
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're so confident in the quality of our Sidr honey that we back every purchase with our comprehensive guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {guarantees.map((guarantee, index) => {
            const IconComponent = guarantee.icon;
            return (
              <Card key={index} className="honey-hover border-border hover:honey-shadow text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 honey-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {guarantee.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {guarantee.description}
                  </p>
                  
                  <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    <span>{guarantee.highlight}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main guarantee banner */}
        <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="p-8 lg:p-12">
              <div className="flex items-center mb-4">
                <Shield className="w-8 h-8 text-primary mr-3" />
                <span className="text-primary font-semibold text-lg">Risk-Free Purchase</span>
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground font-serif mb-4">
                Try Royal Sidr Honey Risk-Free for 30 Days
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We're confident you'll love the pure taste and health benefits of our Sidr honey. 
                If for any reason you're not completely satisfied, simply contact us within 30 days 
                for a full refund - no questions asked.
              </p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-foreground">Free shipping on orders over PKR 2,000</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-foreground">Secure packaging to preserve freshness</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-foreground">24/7 customer support available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-foreground">Lab certificate included with every order</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="honey-gradient honey-hover text-white border-0"
                >
                  Shop Now - Risk Free
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Us: +92-318-0539694
                </Button>
              </div>
            </div>
            
            <div className="relative h-64 lg:h-full min-h-[400px]">
              <img 
                src="/src/assets/product-3.jpg" 
                alt="Royal Sidr Honey guarantee" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/20"></div>
              
              {/* Floating guarantee badge */}
              <div className="absolute top-6 left-6 bg-white rounded-full p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">30</div>
                  <div className="text-xs text-muted-foreground">Day Guarantee</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact support */}
        <div className="mt-12 bg-muted rounded-2xl p-8 text-center">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Have Questions? We're Here to Help!
          </h3>
          <p className="text-muted-foreground mb-6">
            Our customer support team is available 24/7 to answer any questions about our products or guarantee.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Chat on WhatsApp
            </Button>
            <Button 
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call: +92-318-0539694
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;

