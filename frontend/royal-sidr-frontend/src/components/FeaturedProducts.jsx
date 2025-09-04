import React from 'react';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter } from './ui/card';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Premium Sidr Honey 500g",
      price: 2500,
      originalPrice: 3000,
      image: "/src/assets/product-1.jpg",
      rating: 4.9,
      reviews: 156,
      badge: "Best Seller",
      description: "Pure Sidr honey from the mountains of Pakistan. Rich in antioxidants and natural enzymes.",
      features: ["100% Pure", "Lab Tested", "Raw & Unprocessed"]
    },
    {
      id: 2,
      name: "Royal Sidr Honey 1kg",
      price: 4500,
      originalPrice: 5500,
      image: "/src/assets/product-2.jpg",
      rating: 4.8,
      reviews: 89,
      badge: "Family Pack",
      description: "Large family pack of premium Sidr honey. Perfect for daily consumption and gifting.",
      features: ["Family Size", "Premium Quality", "Gift Packaging"]
    },
    {
      id: 3,
      name: "Organic Sidr Honey 250g",
      price: 1500,
      originalPrice: 1800,
      image: "/src/assets/product-3.jpg",
      rating: 5.0,
      reviews: 67,
      badge: "New",
      description: "Small batch organic Sidr honey. Perfect for first-time buyers and sampling.",
      features: ["Organic Certified", "Small Batch", "Trial Size"]
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <section id="shop" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground font-serif mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our premium collection of pure Sidr honey, carefully sourced and packaged to preserve its natural goodness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group honey-hover overflow-hidden border-border">
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge 
                    variant="secondary" 
                    className={`${
                      product.badge === 'Best Seller' ? 'bg-primary text-primary-foreground' :
                      product.badge === 'New' ? 'bg-accent text-accent-foreground' :
                      'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    {product.badge}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex flex-col space-y-2">
                    <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="w-10 h-10 p-0">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) 
                            ? 'text-primary fill-current' 
                            : 'text-muted-foreground'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground ml-2">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {product.name}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {product.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-foreground">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  {product.originalPrice && (
                    <Badge variant="destructive" className="text-xs">
                      Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </Badge>
                  )}
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button className="w-full honey-gradient honey-hover text-white border-0">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="honey-hover border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

