"use client"
import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/placeholder-data";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Code, TabletSmartphone, Globe } from "lucide-react";

export default function PortfolioPage() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])


  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl font-bold tracking-tight mb-12 text-center font-headline">My Projects</h1>
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {projects.slice(0, 5).map((project, index) => (
              <CarouselItem key={index}>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-2">
                      <div className="relative h-64 md:h-auto">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover"
                           data-ai-hint={project.hint}
                        />
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <h2 className="text-2xl font-semibold text-primary mb-4">{project.title}</h2>
                        <p className="text-muted-foreground mb-6 flex-grow">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                          ))}
                        </div>
                        <div className="flex gap-4">
                          {project.liveDemoUrl && (
                            <Button asChild>
                              <Link href={project.liveDemoUrl}>
                                <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                              </Link>
                            </Button>
                          )}
                          {project.webCodeUrl && !project.appCodeUrl && (
                             <Button asChild variant="outline">
                              <Link href={project.webCodeUrl}>
                                <Code className="mr-2 h-4 w-4" /> Code
                              </Link>
                            </Button>
                          )}
                          {project.webCodeUrl && project.appCodeUrl && (
                             <Button asChild variant="outline">
                              <Link href={project.webCodeUrl}>
                                <Globe className="mr-2 h-4 w-4" /> Web Code
                              </Link>
                            </Button>
                          )}
                           {project.appCodeUrl && (
                             <Button asChild variant="outline">
                              <Link href={project.appCodeUrl}>
                                <TabletSmartphone className="mr-2 h-4 w-4" /> App Code
                              </Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
           <div className="flex items-center justify-center mt-4 gap-4">
              <CarouselPrevious className="static -translate-y-0" />
              <div className="text-sm text-muted-foreground">
                {current} of {count}
              </div>
              <CarouselNext className="static -translate-y-0" />
            </div>
        </Carousel>
      </div>
    </div>
  );
}
