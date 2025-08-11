"use client";

import React, { useState } from 'react';
import FuzzyText from '@/components/FuzzyText';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  const [hoverIntensity, setHoverIntensity] = useState(0.6);
  const [enableHover, setEnableHover] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <FuzzyText 
        baseIntensity={0.2} 
        hoverIntensity={hoverIntensity} 
        enableHover={enableHover}
      >
        404
      </FuzzyText>
      <p className="mt-4 text-lg text-muted-foreground">
        Oops! The page you're looking for doesn't seem to exist.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">
          Go back to Home
        </Link>
      </Button>
    </div>
  );
}
