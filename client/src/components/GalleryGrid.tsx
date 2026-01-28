import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GalleryItem, GalleryCategory, categoryLabels, allCategories } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight, Clock, Package } from "lucide-react";

interface GalleryGridProps {
  items: GalleryItem[];
  showFilters?: boolean;
}

export function GalleryGrid({ items, showFilters = true }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | "all">("all");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = selectedCategory === "all" 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  const openLightbox = (item: GalleryItem) => {
    setLightboxItem(item);
    setCurrentIndex(filteredItems.findIndex(i => i.id === item.id));
  };

  const closeLightbox = () => {
    setLightboxItem(null);
  };

  const goToPrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    setCurrentIndex(newIndex);
    setLightboxItem(filteredItems[newIndex]);
  };

  const goToNext = () => {
    const newIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    setLightboxItem(filteredItems[newIndex]);
  };

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap gap-2 mb-8">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
            data-testid="filter-all"
          >
            All
          </Button>
          {allCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              data-testid={`filter-${category}`}
            >
              {categoryLabels[category]}
            </Button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group relative aspect-[4/3] rounded-md overflow-hidden cursor-pointer bg-muted"
            onClick={() => openLightbox(item)}
            data-testid={`gallery-item-${item.id}`}
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-medium text-sm leading-tight">{item.title}</p>
                <Badge variant="secondary" className="mt-2 text-xs">
                  {categoryLabels[item.category]}
                </Badge>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!lightboxItem} onOpenChange={() => closeLightbox()}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95 border-none">
          <DialogTitle className="sr-only">
            {lightboxItem?.title || "Gallery Image"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            View gallery image details and navigate through the portfolio
          </DialogDescription>
          {lightboxItem && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
                onClick={closeLightbox}
                data-testid="button-close-lightbox"
              >
                <X className="h-5 w-5" />
              </Button>

              <div className="relative aspect-video">
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="w-full h-full object-contain"
                />

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={(e) => { e.stopPropagation(); goToNext(); }}
                  data-testid="button-next-image"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>

              <div className="p-6 bg-background">
                <h3 className="font-semibold text-lg">{lightboxItem.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{lightboxItem.description}</p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                  <Badge variant="secondary">{categoryLabels[lightboxItem.category]}</Badge>
                  {lightboxItem.material && (
                    <span className="flex items-center gap-1.5">
                      <Package className="h-3.5 w-3.5" />
                      {lightboxItem.material}
                    </span>
                  )}
                  {lightboxItem.turnaround && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {lightboxItem.turnaround}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  {currentIndex + 1} of {filteredItems.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
