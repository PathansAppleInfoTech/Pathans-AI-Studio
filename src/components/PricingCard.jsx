import React from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

function PricingCard({ name, price, description, features, isPopular = false, ctaText = "Get started", ctaLink = "/contact" }) {
  return (
    <div className={`relative bg-card rounded-2xl p-8 border transition-all duration-300 flex flex-col h-full ${
      isPopular 
        ? 'border-primary shadow-lg shadow-primary/20 scale-105' 
        : 'border-border/40 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10'
    }`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex px-4 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
            Recommended
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-2">{name}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-muted-foreground">/video</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        asChild 
        className={`w-full transition-all duration-200 ${
          isPopular 
            ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
            : ''
        }`}
        variant={isPopular ? 'default' : 'outline'}
      >
        <Link to={ctaLink}>{ctaText}</Link>
      </Button>
    </div>
  );
}

export default PricingCard;