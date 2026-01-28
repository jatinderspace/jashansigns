import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { Service, getServiceIcon } from "@/data/services";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const IconComponent = getServiceIcon(service.icon);

  return (
    <Card className="group hover-elevate flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="p-3 rounded-md bg-primary/10 text-primary">
            <IconComponent className="h-6 w-6" />
          </div>
          {service.startingPrice && (
            <Badge variant="secondary" className="text-xs">
              From {service.startingPrice}
            </Badge>
          )}
        </div>
        <h3 className="text-lg font-semibold mt-4 leading-tight">{service.title}</h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {service.shortDescription}
        </p>
      </CardContent>
      <CardFooter className="pt-0 flex gap-2 flex-wrap">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" data-testid={`button-learn-${service.id}`}>
              Learn More
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                  <IconComponent className="h-5 w-5" />
                </div>
                <DialogTitle className="text-xl">{service.title}</DialogTitle>
              </div>
              <DialogDescription className="text-left pt-2">
                {service.fullDescription}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <h4 className="font-medium text-sm mb-2">Features</h4>
                <ul className="grid grid-cols-1 gap-1.5">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-sm mb-2">Common Applications</h4>
                <div className="flex flex-wrap gap-1.5">
                  {service.examples.map((example, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {example}
                    </Badge>
                  ))}
                </div>
              </div>
              {service.startingPrice && (
                <div className="pt-2 border-t">
                  <p className="text-sm text-muted-foreground">
                    Starting at <span className="font-semibold text-foreground">{service.startingPrice}</span>
                  </p>
                </div>
              )}
              <Link href="/pricing">
                <Button className="w-full mt-2" data-testid={`button-quote-${service.id}`}>
                  Request a Quote
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </DialogContent>
        </Dialog>
        <Link href="/pricing">
          <Button size="sm" data-testid={`button-quick-quote-${service.id}`}>
            Get Quote
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
