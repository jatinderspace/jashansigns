import { Clock, Shield, Paintbrush, Award } from "lucide-react";

const badges = [
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Rush services available"
  },
  {
    icon: Shield,
    title: "Durable Materials",
    description: "5-7 year warranties"
  },
  {
    icon: Paintbrush,
    title: "Design Help",
    description: "In-house design team"
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description: "100% satisfaction"
  }
];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {badges.map((badge, index) => (
        <div 
          key={index}
          className="flex flex-col items-center text-center p-4 lg:p-6 rounded-md bg-card border"
        >
          <div className="p-3 rounded-full bg-primary/10 text-primary mb-3">
            <badge.icon className="h-5 w-5" />
          </div>
          <h3 className="font-semibold text-sm">{badge.title}</h3>
          <p className="text-muted-foreground text-xs mt-1">{badge.description}</p>
        </div>
      ))}
    </div>
  );
}
