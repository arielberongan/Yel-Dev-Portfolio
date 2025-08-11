import { Card, CardContent } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experienceData = [
  {
    title: "Web Developer/Wordpress Developer (Intern)",
    company: "Ferret9 Creative Solutions",
    dates: "Jan 2025 - Jun 2025",
    description: "As a Web Developer/WordPress Developer intern at Ferret9 Creative Solutions, I helped build and maintain responsive WordPress websites by customizing themes and plugins. I collaborated with the design team to improve user experience and ensured sites were mobile-friendly. I also assisted with content updates, SEO optimization, and troubleshooting to keep websites running smoothly.",
  },
  {
    title: "Automated Cooperative System (Web and App Development)",
    company: "Cebu Technological University-Ginatilan Extension Campus",
    dates: "Mar 2024 - Sept 2024",
    description: "I contributed to the development of the Automated Cooperative System for Cebu Technological University-Ginatilan Extension Campus, working on both the web and mobile app. My responsibilities included designing user-friendly interfaces, coding key features, and ensuring seamless integration between the web platform and mobile application to improve cooperative management efficiency.",
  },
];

export default function ExperiencePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Experience</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {experienceData.map((exp, index) => (
          <Card key={index} className="bg-card text-card-foreground flex flex-col">
            <CardContent className="p-6 flex-grow flex flex-col">
              <div className="flex items-start gap-4">
                <div className="text-primary pt-1">
                  <Briefcase size={24} />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-primary">{exp.title}</h2>
                  <p className="text-muted-foreground mt-1">{exp.company}</p>
                </div>
              </div>
              <div className="pl-10 mt-4 flex-grow space-y-4">
                <p className="text-sm text-muted-foreground">{exp.dates}</p>
                <p className="text-muted-foreground">{exp.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}