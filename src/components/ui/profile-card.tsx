"use client"

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Mail } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface ProfileCardProps {
  name: string;
  title: string;
  handle: string;
  status: string;
  contactText: string;
  avatarUrl: string;
  showUserInfo?: boolean;
  enableTilt?: boolean;
  enableMobileTilt?: boolean;
  onContactClick?: () => void;
  className?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  title,
  handle,
  status,
  contactText,
  avatarUrl,
  showUserInfo = true,
  enableTilt = true,
  enableMobileTilt = false,
  onContactClick,
  className,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !enableTilt) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!enableMobileTilt && window.innerWidth < 768) return;

      const { left, top, width, height } = card.getBoundingClientRect();
      const x = e.clientX - left - width / 2;
      const y = e.clientY - top - height / 2;

      const rotateX = (y / height) * -15; // Reduced rotation
      const rotateY = (x / width) * 15; // Reduced rotation

      card.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    };

    const handleMouseLeave = () => {
      if (!card) return;
      card.style.transform = 'perspective(1500px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enableTilt, enableMobileTilt]);

  return (
    <div
      ref={cardRef}
      className={cn(
        'group relative w-full max-w-sm rounded-2xl bg-black/30 backdrop-blur-md text-white transition-transform duration-300 ease-out border border-white/10 shadow-2xl shadow-purple-500/10',
        className
      )}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary to-accent opacity-0 blur-lg transition duration-1000 group-hover:opacity-70 group-hover:duration-200"></div>
      
      <div className="relative p-8 flex flex-col items-center">
        {showUserInfo && (
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-white">{name}</h2>
                <p className="text-primary">{title}</p>
            </div>
        )}

        <div className="relative mb-8 h-48 w-48">
          <Image
            src={avatarUrl}
            alt={name}
            fill
            className="rounded-full object-cover shadow-lg border-4 border-white/10"
            data-ai-hint="man portrait"
          />
        </div>
        
        <div className="w-full p-4 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-white/20">
                  <AvatarImage src={avatarUrl} alt={handle} />
                  <AvatarFallback>{name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                  <p className="font-semibold text-white">@{handle}</p>
                  <p className="text-xs text-green-400">{status}</p>
              </div>
          </div>
          {onContactClick && (
            <Button 
                onClick={onContactClick} 
                className="bg-white/10 text-white hover:bg-white/20 border border-white/10"
                size="sm"
            >
              <Mail className="mr-2 h-4 w-4" />
              {contactText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;