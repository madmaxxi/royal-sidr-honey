import React from 'react';
import { MapPin, Mountain, Users, Award } from 'lucide-react';
import { Button } from './ui/button';

const OriginStory = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center mb-4">
              <MapPin className="w-6 h-6 text-primary mr-2" />
              <span className="text-primary font-semibold">From Pakistan's Mountains</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif mb-6">
              The Story Behind Our Pure Sidr Honey
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Deep in the pristine valleys of Pakistan, where ancient Sidr trees have flourished for centuries, 
              our story begins. These sacred trees, known locally as "Beri," produce one of the world's most 
              precious and sought-after honeys.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our family has been working with local beekeepers for over three generations, ensuring that 
              every drop of honey maintains its natural purity and therapeutic properties. We follow 
              traditional harvesting methods that respect both the bees and their natural habitat.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 honey-gradient rounded-full flex items-center justify-center flex-shrink-0">
                  <Mountain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Mountain Sourced</h4>
                  <p className="text-sm text-muted-foreground">From 2000+ feet elevation</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 honey-gradient rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Family Tradition</h4>
                  <p className="text-sm text-muted-foreground">3+ generations of expertise</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 honey-gradient rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Premium Grade</h4>
                  <p className="text-sm text-muted-foreground">Highest quality standards</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 honey-gradient rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Traceable Origin</h4>
                  <p className="text-sm text-muted-foreground">Know your honey's source</p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="honey-gradient honey-hover text-white border-0"
            >
              Learn More About Our Process
            </Button>
          </div>

          {/* Image/Video */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src="/src/assets/product-2.jpg" 
                alt="Sidr honey harvesting in Pakistan mountains" 
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              
              {/* Play button overlay for video */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Button 
                  size="lg" 
                  className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white/50 p-0"
                >
                  <div className="w-0 h-0 border-l-8 border-r-0 border-t-6 border-b-6 border-l-white border-t-transparent border-b-transparent ml-1"></div>
                </Button>
              </div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25+</div>
                <div className="text-xs text-muted-foreground">Years Experience</div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4 border border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-xs text-muted-foreground">Natural & Pure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OriginStory;

