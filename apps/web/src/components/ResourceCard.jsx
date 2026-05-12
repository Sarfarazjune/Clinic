
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function ResourceCard({ title, excerpt, category, readMoreLink = "#" }) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-all duration-300">
      <CardHeader>
        <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium mb-2 w-fit">
          {category}
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground text-sm leading-relaxed">{excerpt}</p>
      </CardContent>
      <CardFooter className="mt-auto">
        <Button variant="ghost" asChild className="group">
          <Link to={readMoreLink}>
            Read more
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ResourceCard;
