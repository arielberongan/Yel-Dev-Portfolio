"use client";
import ProfileCard from '@/components/ui/profile-card';
import Particles from '@/components/Particles';

export default function ContactPage() {
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
        <Particles
            className="absolute inset-0 -z-10"
            particleCount={100}
            particleColors={["#FFFFFF", "hsl(var(--primary))", "hsl(var(--accent))"]}
            speed={0.05}
            particleBaseSize={1.5}
          />
       <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-purple-900/20 to-transparent"></div>
      <ProfileCard
        name="Ariel Berongan"
        title="Web Developer"
        handle="yeldev"
        status="Online"
        contactText="Get in Touch"
        avatarUrl="/Ariel Berongan Cntct.jpg"
        showUserInfo={true}
        enableTilt={true}
        enableMobileTilt={false}
        onContactClick={() => window.location.href = 'mailto:arielberongan28@gmail.com'}
      />
    </div>
  );
}
