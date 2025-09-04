import React from 'react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/product-3.jpg" 
          alt="Pure Sidr Honey" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
              <Star className="w-3 h-3 mr-1" />
              100% Pure
            </Badge>
            <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
              <Shield className="w-3 h-3 mr-1" />
              Certified Organic
            </Badge>
            <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
              <Truck className="w-3 h-3 mr-1" />
              Free Shipping
            </Badge>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="font-serif">Royal Sidr Honey</span>
            <br />
            <span className="honey-text-gradient text-3xl sm:text-4xl lg:text-5xl font-normal">
              100% Pure Beri (Sidr) Honey
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
            Experience the finest quality Sidr honey sourced directly from the pristine valleys of Pakistan. 
            Rich in natural enzymes, antioxidants, and healing properties that have been treasured for centuries.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              size="lg" 
              className="honey-gradient honey-hover text-white border-0 text-lg px-8 py-4"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-foreground text-lg px-8 py-4"
            >
              Learn More
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            <div className="flex items-center space-x-3 text-white/80">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-white">Lab Tested</p>
                <p className="text-sm">Purity Guaranteed</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-white/80">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-white">Premium Quality</p>
                <p className="text-sm">Directly Sourced</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 text-white/80">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-white">Fast Delivery</p>
                <p className="text-sm">Worldwide Shipping</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

