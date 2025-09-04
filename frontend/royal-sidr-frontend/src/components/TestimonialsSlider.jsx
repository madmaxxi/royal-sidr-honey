import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const TestimonialsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Ahmed",
      location: "Karachi, Pakistan",
      rating: 5,
      review: "I've been using Royal Sidr Honey for 6 months now, and the quality is exceptional. It has helped improve my digestion and energy levels significantly. The taste is pure and natural, unlike other honey brands I've tried.",
      avatar: "SA",
      verified: true
    },
    {
      id: 2,
      name: "Dr. Muhammad Ali",
      location: "Lahore, Pakistan",
      rating: 5,
      review: "As a healthcare professional, I recommend Royal Sidr Honey to my patients. The purity and therapeutic properties are remarkable. It's particularly effective for respiratory issues and wound healing.",
      avatar: "MA",
      verified: true
    },
    {
      id: 3,
      name: "Fatima Khan",
      location: "Islamabad, Pakistan",
      rating: 5,
      review: "This honey is a game-changer! I use it daily in my tea and for my skincare routine. My skin has never looked better, and I feel more energetic throughout the day. Highly recommended!",
      avatar: "FK",
      verified: true
    },
    {
      id: 4,
      name: "Ahmed Hassan",
      location: "Dubai, UAE",
      rating: 5,
      review: "I order Royal Sidr Honey regularly for my family. The international shipping is reliable, and the honey arrives in perfect condition. It's the best Sidr honey I've found outside of Pakistan.",
      avatar: "AH",
      verified: true
    },
    {
      id: 5,
      name: "Lisa Johnson",
      location: "London, UK",
      rating: 5,
      review: "Discovered this honey through a friend's recommendation. The quality is outstanding, and I love knowing exactly where it comes from. It's become a staple in our household for natural wellness.",
      avatar: "LJ",
      verified: true
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${
          i < rating ? 'text-primary fill-current' : 'text-muted-foreground'
        }`} 
      />
    ));
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who have experienced the pure goodness of Royal Sidr Honey.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main testimonial */}
          <Card className="border-border shadow-lg">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center">
                <Quote className="w-12 h-12 text-primary mx-auto mb-6 opacity-50" />
                
                <div className="flex justify-center mb-4">
                  {renderStars(testimonials[currentSlide].rating)}
                </div>
                
                <blockquote className="text-lg lg:text-xl text-foreground mb-8 leading-relaxed italic">
                  "{testimonials[currentSlide].review}"
                </blockquote>
                
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 honey-gradient rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {testimonials[currentSlide].avatar}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-foreground">
                        {testimonials[currentSlide].name}
                      </h4>
                      {testimonials[currentSlide].verified && (
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[currentSlide].location}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 w-full px-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevSlide}
              className="w-10 h-10 rounded-full p-0 bg-white/80 backdrop-blur-sm hover:bg-white border-border shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={nextSlide}
              className="w-10 h-10 rounded-full p-0 bg-white/80 backdrop-blur-sm hover:bg-white border-border shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Slide indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'honey-gradient' 
                    : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 bg-muted rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <p className="text-sm text-muted-foreground">Reviews</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">85%</div>
              <p className="text-sm text-muted-foreground">Repeat Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;

