
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

function TeamMemberCard({ name, credentials, specialization, experience, image, bio }) {
  return (
    <Card className="overflow-hidden bg-card border border-border shadow-sm hover:shadow-md transition-all duration-300 rounded-md">
      <div className="aspect-[4/3] overflow-hidden bg-muted relative">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-secondary">
            <div className="text-4xl font-light text-primary/40 tracking-widest">
              {name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
        )}
      </div>
      <CardContent className="pt-6 pb-8 px-6">
        <div className="border-b border-border pb-4 mb-4">
          <h3 className="text-xl font-semibold text-primary mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground font-medium">{credentials}</p>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-foreground uppercase tracking-wider mb-1">Specialization</p>
            <p className="text-sm text-muted-foreground">{specialization}</p>
          </div>
          {bio && (
            <div>
              <p className="text-sm text-muted-foreground line-clamp-3">{bio}</p>
            </div>
          )}
          {experience && (
            <div className="inline-block bg-muted px-3 py-1 rounded-sm text-xs font-medium text-foreground">
              {experience}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default TeamMemberCard;
