import React from 'react';
import { ShoppingCart, ArrowRight, Star, Shield, Truck, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const FinalCTA = () => {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFD700' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Urgency badges */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Badge variant="secondary" className="bg-red-100 text-red-700 border-red-200">
              <Clock className="w-3 h-3 mr-1" />
              Limited Stock Available
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
              <Truck className="w-3 h-3 mr-1" />
              Free Shipping Today
            </Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
              <Shield className="w-3 h-3 mr-1" />
              30-Day Guarantee
            </Badge>
          </div>

          <h2 className="text-3xl lg:text-5xl font-bold text-foreground font-serif mb-6">
            Ready to Experience the
            <span className="honey-text-gradient block lg:inline lg:ml-3">
              Pure Goodness of Sidr Honey?
            </span>
          </h2>

          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of satisfied customers who have made Royal Sidr Honey part of their daily wellness routine. 
            Order now and taste the difference that pure, authentic Sidr honey can make in your life.
          </p>

          {/* Social proof */}
          <div className="flex items-center justify-center space-x-6 mb-10">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-current" />
              ))}
              <span className="ml-2 text-foreground font-semibold">4.9/5</span>
            </div>
            <div className="text-muted-foreground">•</div>
            <div className="text-foreground font-semibold">500+ Reviews</div>
            <div className="text-muted-foreground">•</div>
            <div className="text-foreground font-semibold">10,000+ Customers</div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="honey-gradient honey-hover text-white border-0 text-lg px-8 py-4 shadow-lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Shop Now - Free Shipping
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-4"
            >
              View All Products
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 text-muted-foreground">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm">100% Pure & Natural</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-muted-foreground">
              <Truck className="w-5 h-5 text-primary" />
              <span className="text-sm">Free Worldwide Shipping</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-muted-foreground">
              <Star className="w-5 h-5 text-primary" />
              <span className="text-sm">30-Day Money Back</span>
            </div>
          </div>
        </div>

        {/* Special offer banner */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg border border-border p-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🎉 Special Launch Offer
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Get 20% OFF Your First Order
            </h3>
            
            <p className="text-muted-foreground mb-6">
              Use code <span className="font-mono bg-muted px-2 py-1 rounded font-semibold">WELCOME20</span> at checkout
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="honey-gradient honey-hover text-white border-0"
              >
                Claim Your Discount Now
              </Button>
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Offer expires in 48 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
            <a 
              href="tel:+923180539694" 
              className="text-primary hover:text-primary/80 transition-colors"
            >
              📞 +92-318-0539694
            </a>
            <div className="hidden sm:block text-muted-foreground">•</div>
            <a 
              href="mailto:royalsidrh@gmail.com" 
              className="text-primary hover:text-primary/80 transition-colors"
            >
              ✉️ royalsidrh@gmail.com
            </a>
            <div className="hidden sm:block text-muted-foreground">•</div>
            <a 
              href="https://wa.me/923180539694" 
              className="text-primary hover:text-primary/80 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;

