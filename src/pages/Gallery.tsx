import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";

// Import gallery images
import assemblyImg01 from "@/assets/gallery/assembly-01.jpg";
import assemblyImg02 from "@/assets/gallery/assembly-02.png";
import bathroomImg01 from "@/assets/gallery/bathroom-01.png";
import bathroomImg02 from "@/assets/gallery/bathroom-02.png";
import bathroomImg03 from "@/assets/gallery/bathroom-03.png";
import electricalImg01 from "@/assets/gallery/electrical-01.png";
import electricalImg02 from "@/assets/gallery/electrical-02.png";
import electricalImg03 from "@/assets/gallery/electrical-03.png";
import electricalImg04 from "@/assets/gallery/electrical-04.png";
import kitchenImg01 from "@/assets/gallery/kitchen-01.png";
import kitchenImg02 from "@/assets/gallery/kitchen-02.png";
import renovationImg01 from "@/assets/gallery/renovation-01.png";
import renovationImg02 from "@/assets/gallery/renovation-02.png";
import renovationImg03 from "@/assets/gallery/renovation-03.jpg";
import renovationImg04 from "@/assets/gallery/renovation-04.jpg";
import renovationImg05 from "@/assets/gallery/renovation-05.png";
import renovationImg06 from "@/assets/gallery/renovation-06.jpg";
import tvMountingImg01 from "@/assets/gallery/tv-mounting-01.png";
import plumbingImg01 from "@/assets/gallery/plumbing-01.png";
import plumbingImg02 from "@/assets/gallery/plumbing-02.png";





interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

interface GalleryCategory {
  name: string;
  images: GalleryImage[];
}

const galleryData: GalleryCategory[] = [
  {
    name: "Assembly",
    images: [
      {
        src: assemblyImg01,
        alt: "Home Gym Equipment Assembly",
        title: "Home Gym Equipment Assembly",
      },
      {
        src: assemblyImg02,
        alt: "Furniture Assembly",
        title: "Furniture Assembly",
      },
    ],
  },
  {
    name: "Bathroom",
    images: [
      {
        src: bathroomImg01,
        alt: "Bathroom Remodelling",
        title: "Bathroom Remodelling",
      },
      {
        src: bathroomImg02,
        alt: "Bathroom Vanities",
        title: "Bathroom Vanities",
      },
      
    ],
  },
  {
    name: "Electrical Fixtures",
    images: [
      {
        src: electricalImg01,
        alt: "Breaker Box Labeling",
        title: "Breaker Box Labeling",
      },
      {
        src: electricalImg02,
        alt: "Ceiling Fans and Light Fixtures",
        title: "Ceiling Fans and Light Fixtures",
      },
      {
        src: electricalImg03,
        alt: "Dryer Outlets",
        title: "Dryer Outlets",
      },
      {
        src: electricalImg04,
        alt: "GFCI Outlets",
        title: "GFCI Outlets",
      },
    ],
  },
  {
    name: "Kitchen",
    images: [
      {
        src: kitchenImg01,
        alt: "Kitchen Remodelling",
        title: "Kitchen Remodelling",
      },
      {
        src: kitchenImg02,
        alt: "Garbage Disposals",
        title: "Garbage Disposals",
      },
    ],
  },
  {
    name: "Renovation",
    images: [
      {
        src: renovationImg01,
        alt: "Room Partitioning",
        title: "Room Partitioning",
      },
      {
        src: renovationImg02,
        alt: "Small Concrete Projects",
        title: "Small Concrete Projects",
      },
      {
        src: renovationImg03,
        alt: "Drywall Installation",
        title: "Drywall Installation",
      },
      {
        src: renovationImg04,
        alt: "Laminate and LVP Flooring",
        title: "Laminate and LVP Flooring",
      },
      {
        src: renovationImg05,
        alt: "Screened Patio Enclosure",
        title: "Screened Patio Enclosure",
      },
      {
        src: renovationImg06,
        alt: "Screened Patio Enclosures",
        title: "Screened Patio Enclosures",
      },
    ],
  },
  {
    name: "TV Mounting",
    images: [
      {
        src: tvMountingImg01,
        alt: "TV Mounting",
        title: "TV Mounting",
      },
    ],
  },
  {
    name: "Plumbing",
    images: [
      {
        src: plumbingImg01,
        alt: "Plumbing 1",
        title: "Plumbing 1",
      },
      {
        src: plumbingImg02,
        alt: "Plumbing 2",
        title: "Plumbing 2",
      },
    ],
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...galleryData.map((cat) => cat.name)];

  const filteredImages =
    selectedCategory === "All"
      ? galleryData.flatMap((cat) => cat.images)
      : galleryData.find((cat) => cat.name === selectedCategory)?.images || [];

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Work Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse through our collection of completed projects and see the quality workmanship that sets us apart.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const categoryData = galleryData.find((cat) => cat.name === category);
            const imageCount =
              category === "All"
                ? galleryData.reduce((sum, cat) => sum + cat.images.length, 0)
                : categoryData?.images.length || 0;

            return (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className="text-sm md:text-base"
              >
                {category}
                {imageCount > 0 && (
                  <span className="ml-2 text-xs opacity-70">({imageCount})</span>
                )}
              </Button>
            );
          })}
        </div>

        {/* Gallery Carousel */}
        {filteredImages.length > 0 ? (
          <div className="max-w-5xl mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {filteredImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="p-4">
                      <div className="bg-card rounded-lg overflow-hidden shadow-lg">
                        <div className="aspect-video w-full overflow-hidden bg-muted">
                          <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 md:-left-12" />
              <CarouselNext className="right-0 md:-right-12" />
            </Carousel>
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No images available for this category yet. Check back soon!
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Contact us today for a free consultation and let us help you with your next project.
          </p>
          <Button size="lg" asChild>
            <a href="/service">Request Service</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
