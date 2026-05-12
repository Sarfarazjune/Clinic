
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function ServiceCard({ icon: Icon, title, description, benefits, ctaText = "Learn more", ctaLink = "/contact" }) {
  return (
    <Card className="flex flex-col h-full bg-card border border-border shadow-sm hover:shadow-md transition-shadow duration-300 rounded-md overflow-hidden group">
      <CardHeader className="pb-4 pt-6 px-6">
        <div className="flex items-center space-x-4 mb-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Icon className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl font-semibold text-primary">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex-grow px-6">
        <p className="text-muted-foreground mb-6">{description}</p>
        {benefits && benefits.length > 0 && (
          <ul className="space-y-2 border-t border-border pt-4">
            {benefits.slice(0, 3).map((benefit, index) => (
              <li key={index} className="flex items-start space-x-3 text-sm">
                <Check className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <span className="text-foreground/80">{benefit}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      <CardFooter className="mt-auto pt-4 pb-6 px-6">
        <Button asChild variant="ghost" className="w-full justify-between px-0 hover:bg-transparent hover:text-accent text-primary font-medium">
          <Link to={ctaLink}>
            {ctaText}
            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ServiceCard;
