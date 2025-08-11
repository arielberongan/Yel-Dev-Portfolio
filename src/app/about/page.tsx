import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">About Me</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="relative aspect-[4/5] w-full max-w-sm mx-auto">
            <Image
              src="/Ariel Berongan.jpg"
              alt="Ariel Berongan"
              fill
              className="rounded-lg object-cover"
              data-ai-hint="man portrait"
            />
          </div>
        </div>
        <div className="md:col-span-2 space-y-4 text-muted-foreground">
          <p>
            I am a passionate and driven Bachelor of Science in Information
            Technology graduate with a strong foundation in software development,
            web technologies, and database management. Alongside my skills in
            front-end and back-end development, I specialize in WordPress
            development—building custom themes, plugins, and responsive websites
            tailored to client needs.
          </p>
          <p>
            Throughout my academic journey and projects, I have honed my
            abilities in UI/UX design, cloud services, and content management
            systems. I thrive on creating user-friendly, efficient, and visually
            appealing solutions that drive results.
          </p>
          <p>
            Eager to learn and grow, I’m ready to contribute to innovative
            projects and collaborate with teams to deliver impactful digital
            experiences. Let’s build something great together!
          </p>
        </div>
      </div>
    </div>
  );
}
