import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

function DoctorCard({ doctor, variant = 'default' }) {
  const isPreview = variant === 'preview';

  return (
    <Card
      className={cn(
        'group overflow-hidden rounded-2xl border border-border/70 bg-background shadow-sm transition duration-200',
        isPreview ? 'hover:shadow-md' : 'hover:shadow-lg'
      )}
    >
      <CardHeader className="p-4">
        <div className={cn(isPreview ? 'space-y-1' : 'space-y-2')}>
          <CardTitle className={cn(isPreview ? 'text-sm font-semibold text-secondary' : 'text-base font-semibold text-secondary')}>
            {doctor.name}
          </CardTitle>
          <p className={cn('text-sm font-medium', isPreview ? 'text-foreground/90' : 'text-foreground/90')}>
            {doctor.specialty}
          </p>
          <p className={cn('text-xs', isPreview ? 'text-muted-foreground' : 'text-muted-foreground')}>
            {doctor.qualification}
          </p>
          {!isPreview && <p className="text-sm leading-relaxed text-foreground/80">{doctor.description}</p>}
        </div>
      </CardHeader>

      <CardFooter className="px-4 pb-4 pt-0">
        <Button
          asChild
          className={cn(
            'w-full rounded-full transition-colors text-sm',
            isPreview ? 'h-9 bg-primary text-primary-foreground hover:bg-primary/90' : 'h-10 bg-primary text-primary-foreground hover:bg-primary/90'
          )}
        >
          <Link to="/contact">Book Appointment</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default DoctorCard;
