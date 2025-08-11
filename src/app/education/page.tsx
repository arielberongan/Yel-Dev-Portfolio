import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const educationData = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: "Cebu Technological Univeristy - Ginatilan Extension Campus",
    years: "2021 - 2025",
    location: "Poblacion, Ginatilan, Cebu",
  },
  {
    degree: "Technical Vocational Education & Training Department",
    institution: "Sisters of Mary School - Boystown, Inc.",
    years: "2014 - 2020",
    location: "Tungkop, Minglanilla, Cebu",
  },
];

const certificationData = [
  {
    title: "Master Microsoft 365 Certificate: Pro Hacks- Microsoft Essentials",
    provider: "Microsoft in Partnership with JobStreet",
    year: "2025",
    description: "Completed a comprehensive training on Microsoft 365, focusing on essential tools like Word, Excel, PowerPoint, Outlook, and Teams. Gained hands-on skills and productivity hacks to work more efficiently using Microsoft's core business applications."
  },
  {
    title: "ChatGPT Certificate: Mastering Career Growth with AI",
    provider: "Career Hub JobStreet by Seek",
    year: "2025",
    description: "Completed specialized training on leveraging AI tools like ChatGPT to enhance career development, improve productivity, and unlock new opportunities through intelligent automation and communication strategies."
  },
  {
    title: "Cyber Resilience: Understanding the Evolving Landscapes of Data Leaks",
    provider: "Department of Information and Communications Technology",
    year: "2024",
    description: "Seminar that focused on cyber resilience strategies, emphasizing the latest trends and challenges in data leaks. Gained insights into protecting sensitive information, mitigating risks, and enhancing organizational security posture."
  },
  {
    title: "Hands only Training on Cardiopulmonary Resuscitation",
    provider: "Philippine Heart Association",
    year: "2019",
    description: "Completed practical training in hands-only CPR techniques to provide effective emergency response for cardiac arrest, emphasizing the importance of immediate chest compressions to save lives."
  }
];

export default function EducationPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Education</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {educationData.map((edu, index) => (
          <Card key={index} className="bg-card text-card-foreground flex flex-col">
            <CardContent className="p-6 flex-grow flex flex-col">
              <div className="flex items-start gap-4">
                <div className="text-primary pt-1">
                  <GraduationCap size={24} />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-primary">{edu.degree}</h2>
                </div>
              </div>
              <div className="pl-10 mt-2 flex-grow">
                <p className="text-muted-foreground">{edu.institution}</p>
              </div>
              <div className="pl-10 mt-4 flex justify-between items-end">
                <p className="text-sm text-muted-foreground">{edu.years}</p>
                <p className="text-sm text-muted-foreground">{edu.location}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">Certifications</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certificationData.map((cert, index) => (
          <Card key={index} className="bg-card text-card-foreground flex flex-col">
            <CardContent className="p-6 flex-grow flex flex-col">
              <div className="flex items-start gap-4">
                 <div className="text-primary pt-1">
                  <Award size={24} />
                </div>
                <div className="flex-1">
                    <h2 className="text-xl font-semibold text-primary">{cert.title}</h2>
                    <p className="text-muted-foreground mt-1">{cert.provider}</p>
                </div>
              </div>
              <div className="pl-10 mt-2 flex-grow space-y-4">
                 <p className="text-sm text-muted-foreground">{cert.year}</p>
                 <p className="text-muted-foreground">{cert.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
