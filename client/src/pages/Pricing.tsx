import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { pricingItems, serviceSizes, timelines, calculateEstimate } from "@/data/pricing";
import { quoteFormSchema, type QuoteFormData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Check, ArrowRight, Loader2, DollarSign, Calculator, ChevronDown, ChevronUp } from "lucide-react";
import { businessInfo } from "@/data/contact";

export default function Pricing() {
  const { toast } = useToast();
  const [estimate, setEstimate] = useState<{ min: number; max: number } | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      serviceType: "",
      size: "",
      quantity: 1,
      timeline: "",
      notes: ""
    }
  });

  const serviceType = form.watch("serviceType");
  const size = form.watch("size");
  const quantity = form.watch("quantity");
  const timeline = form.watch("timeline");

  useEffect(() => {
    if (serviceType && size && quantity && timeline) {
      const newEstimate = calculateEstimate(serviceType, size, quantity, timeline);
      setEstimate(newEstimate);
    } else {
      setEstimate(null);
    }
  }, [serviceType, size, quantity, timeline]);

  const [honeypot, setHoneypot] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: QuoteFormData) => {
      const response = await apiRequest("POST", "/api/quotes", {
        ...data,
        estimateMin: estimate?.min,
        estimateMax: estimate?.max,
        website: honeypot
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Quote Request Submitted!",
        description: data.emailSent 
          ? "We'll get back to you within 24 hours with a detailed quote."
          : `We received your request. For urgent help, call ${businessInfo.phone}`
      });
      form.reset();
      setEstimate(null);
      setHoneypot("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit quote request. Please try again or call us directly.",
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: QuoteFormData) => {
    if (honeypot) return;
    mutation.mutate(data);
  };

  return (
    <div>
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Transparent Pricing
            </h1>
            <p className="text-lg text-muted-foreground">
              Get an instant estimate or request a detailed quote. Final pricing depends on size, materials, 
              design complexity, and installation requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Starting Prices
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {pricingItems.map((item) => {
              const isExpanded = expandedCard === item.id;
              return (
                <Collapsible 
                  key={item.id} 
                  open={isExpanded} 
                  onOpenChange={() => setExpandedCard(isExpanded ? null : item.id)}
                >
                  <Card 
                    className={`relative cursor-pointer transition-all duration-200 hover-elevate ${item.popular ? 'border-primary' : ''} ${isExpanded ? 'ring-2 ring-primary' : ''}`}
                    data-testid={`pricing-card-${item.id}`}
                  >
                    {item.popular && (
                      <Badge className="absolute -top-2.5 left-4 bg-primary">
                        Popular
                      </Badge>
                    )}
                    <CollapsibleTrigger asChild>
                      <div className="w-full">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg">{item.name}</CardTitle>
                              <CardDescription className="text-sm">{item.description}</CardDescription>
                            </div>
                            <div className="text-muted-foreground mt-1">
                              {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pb-4">
                          <div className="mb-2">
                            <span className="text-3xl font-bold">${item.startingPrice}</span>
                            <span className="text-muted-foreground text-sm ml-1">{item.unit}</span>
                          </div>
                          <p className="text-sm text-primary">Click for details</p>
                        </CardContent>
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent className="pt-0 border-t">
                        <h4 className="font-semibold text-sm mb-3 mt-4">What's Included:</h4>
                        <ul className="space-y-2 mb-4">
                          {item.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Check className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <Button 
                          size="sm" 
                          className="w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            form.setValue("serviceType", item.id);
                            document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          data-testid={`button-quote-${item.id}`}
                        >
                          Get Quote
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              );
            })}
          </div>

          <div id="quote-form" className="max-w-3xl mx-auto scroll-mt-24">
            <Card>
              <CardHeader className="text-center pb-2">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <Calculator className="h-6 w-6" />
                  </div>
                </div>
                <CardTitle className="text-2xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Get a Custom Quote
                </CardTitle>
                <CardDescription>
                  Fill out the form below for an instant estimate and to request a detailed quote
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} data-testid="input-quote-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} data-testid="input-quote-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone (optional)</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="(250) 555-0000" {...field} data-testid="input-quote-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="serviceType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Service Type *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-service-type">
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {pricingItems.map((item) => (
                                  <SelectItem key={item.id} value={item.id}>
                                    {item.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="size"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Size *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-size">
                                  <SelectValue placeholder="Select size" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {serviceSizes.map((size) => (
                                  <SelectItem key={size.value} value={size.value}>
                                    {size.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Quantity *</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                min={1} 
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                                data-testid="input-quantity"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="timeline"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Timeline *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-timeline">
                                  <SelectValue placeholder="Select timeline" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {timelines.map((timeline) => (
                                  <SelectItem key={timeline.value} value={timeline.value}>
                                    {timeline.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Additional Details (optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your project - dimensions, colors, design ideas, etc."
                              className="min-h-[100px] resize-none"
                              {...field}
                              data-testid="textarea-notes"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        type="text"
                        id="website"
                        name="website"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {estimate && estimate.min > 0 && (
                      <Card className="bg-primary/5 border-primary/20">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 rounded-full bg-primary/10 text-primary">
                                <DollarSign className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Estimated Range</p>
                                <p className="text-2xl font-bold text-primary">
                                  ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-3">
                            * This is an estimate only. Final quote may vary based on design complexity and specific requirements.
                          </p>
                        </CardContent>
                      </Card>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={mutation.isPending}
                      data-testid="button-submit-quote"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Quote
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-muted-foreground text-sm">
              <strong>Note:</strong> All prices shown are starting prices. Final pricing depends on size, materials, 
              design complexity, quantity, and installation requirements. We'll provide a detailed quote within 24 hours 
              of receiving your request.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
