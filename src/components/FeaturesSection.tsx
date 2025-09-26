import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  MessageSquare, 
  Phone, 
  Brain, 
  MapPin, 
  Users, 
  Shield, 
  AlertTriangle,
  Camera,
  Mic,
  Globe,
  Award,
  Zap,
  Eye
} from "lucide-react";

const FeaturesSection = () => {
  const reportingChannels = [
    {
      icon: Smartphone,
      title: "Mobile & Web App",
      description: "Modern responsive interface with voice-to-text, photo/video upload, and location tracking",
      features: ["Speech-to-text reporting", "Visual hazard documentation", "Real-time GPS tracking"],
      color: "accent"
    },
    {
      icon: MessageSquare,
      title: "SMS Integration",
      description: "Simple text-based reporting via Twilio for universal accessibility",
      features: ["Works on basic phones", "Geo-targeted verification", "Instant confirmation"],
      color: "success"
    },
    {
      icon: Phone,
      title: "Toll-Free Call Center",
      description: "Trained agents seamlessly integrate calls into the digital platform",
      features: ["24/7 availability", "Multi-language support", "Professional assistance"],
      color: "warning"
    }
  ];

  const aiFeatures = [
    {
      icon: Brain,
      title: "Advanced AI Engine",
      description: "95%+ accuracy in analyzing and verifying crowdsourced reports",
      badge: "95% Accuracy"
    },
    {
      icon: Globe,
      title: "Social Media Analytics",
      description: "Real-time sentiment analysis across Facebook, Twitter, and YouTube",
      badge: "Multi-Platform"
    },
    {
      icon: Eye,
      title: "Misinformation Detection",
      description: "Identifies and combats false rumors during emergency situations",
      badge: "AI-Powered"
    },
    {
      icon: MapPin,
      title: "Geo-Intelligence",
      description: "Precise location-based analysis with heatmap generation",
      badge: "Real-time"
    }
  ];

  const platformFeatures = [
    {
      icon: Shield,
      title: "Live Intelligence Dashboard",
      description: "Map-based actionable intelligence for INCOIS officials with dynamic heatmaps"
    },
    {
      icon: Users,
      title: "Gamified Community",
      description: "Points and badge system building trusted 'Sentinels' for consistent reporting"
    },
    {
      icon: AlertTriangle,
      title: "Emergency Alerts",
      description: "Push notifications and flash SMS distribution to affected locations"
    },
    {
      icon: Award,
      title: "Post-Disaster Support",
      description: "Victim compensation portals and active relief center mapping"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="px-4 py-2">
            <Zap className="h-4 w-4 mr-2" />
            360° Coastal Safety Approach
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Hyper-Inclusive Reporting
            <span className="text-gradient-ocean block">Powered by Advanced AI</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Multiple reporting channels ensure no one is left behind, while our AI engine 
            transforms raw citizen reports into actionable intelligence for rapid emergency response.
          </p>
        </div>

        {/* Multi-Channel Reporting */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12">Multi-Channel Reporting System</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {reportingChannels.map((channel, index) => (
              <Card key={index} className="relative overflow-hidden border border-gray-200 hover-lift hover:shadow-intelligence transition-all duration-300 group">
                <CardHeader className="space-y-4">
                  <div className={`p-3 rounded-xl ${
                    channel.color === 'accent' ? 'bg-accent/10' : 
                    channel.color === 'success' ? 'bg-success/10' : 'bg-warning/10'
                  } w-fit group-hover:scale-110 transition-transform interactive-scale`}>
                    <channel.icon className={`h-6 w-6 ${
                      channel.color === 'accent' ? 'text-accent' : 
                      channel.color === 'success' ? 'text-success' : 'text-warning'
                    }`} />
                  </div>
                  <CardTitle className="text-xl">{channel.title}</CardTitle>
                  <CardDescription className="text-base">
                    {channel.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {channel.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        <div className={`w-1.5 h-1.5 rounded-full mr-3 ${
                          channel.color === 'accent' ? 'bg-accent' : 
                          channel.color === 'success' ? 'bg-success' : 'bg-warning'
                        } animate-pulse-soft`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI-Powered Analysis */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12">AI-Powered Verification & Analysis</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover-lift hover:shadow-ocean transition-all duration-300 group glass-card">
                <CardHeader className="space-y-4">
                  <div className="mx-auto p-4 rounded-2xl bg-blue-500 w-fit group-hover:scale-110 transition-transform animate-glow">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Platform Features */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-12">End-to-End Disaster Lifecycle Support</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platformFeatures.map((feature, index) => (
              <Card key={index} className="hover-lift hover:shadow-ocean transition-all duration-300 group glass-card">
                <CardHeader className="space-y-4">
                  <div className="p-3 rounded-xl bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors interactive-scale">
                    <feature.icon className="h-6 w-6 text-primary group-hover:animate-pulse-soft" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;