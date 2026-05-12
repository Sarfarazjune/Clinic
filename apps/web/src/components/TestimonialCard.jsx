
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

function TestimonialCard({ quote, name, condition, date }) {
  return (
    <Card className="h-full bg-card border border-border shadow-sm rounded-md relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-accent"></div>
      <CardContent className="pt-8 pb-8 px-8">
        <Quote className="h-8 w-8 text-muted mb-4" />
        <p className="text-foreground/90 leading-relaxed mb-8 text-base">"{quote}"</p>
        <div>
          <p className="font-semibold text-primary">{name}</p>
          {condition && <p className="text-sm text-muted-foreground mt-0.5">{condition}</p>}
          {date && <p className="text-xs text-muted-foreground mt-2">{date}</p>}
        </div>
      </CardContent>
    </Card>
  );
}

export default TestimonialCard;
