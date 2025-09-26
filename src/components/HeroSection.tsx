import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Smartphone, MessageSquare, Phone, Brain, MapPin, Users, Shield, Zap } from "lucide-react";
import heroImage from "@/assets/nadi-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative py-20 gradient-surface overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-semibold">
                🏆 Smart India Hackathon 2025 • Team Pixel Paradox
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl text-nowrap font-bold leading-tight">
                Transform Citizens into 
                <span className="text-gradient-ocean block">Coastal Sentinels</span>
              </h1>
              
              <p className="text-base md:text-base pt-4 text-muted-foreground leading-tight">
                N.A.D.I. is a revolutionary 360° coastal safety platform that provides INCOIS with 
                verified, real-time ground truth during ocean hazard events through AI-powered 
                crowdsourced intelligence.
              </p>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group hover-lift animate-glow">
                <Shield className="h-5 w-5 group-hover:scale-110 transition-transform" />
                Report Ocean Hazard
              </Button>
              <Button variant="intelligence" size="lg" className="interactive-scale">
                <Brain className="h-5 w-5" />
                View Intelligence Dashboard
              </Button>
            </div>

            {/* Enhanced Key Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center group hover:scale-105 duration-300">
                <div className="text-2xl md:text-3xl font-bold text-gradient-ocean group-hover:animate-pulse-soft">95%</div>
                <div className="text-sm text-muted-foreground">AI Accuracy</div>
              </div>
              <div className="text-center group hover:scale-105 duration-300">
                <div className="text-2xl md:text-3xl font-bold text-gradient-ocean group-hover:animate-pulse-soft">24/7</div>
                <div className="text-sm text-muted-foreground">Monitoring</div>
              </div>
              <div className="text-center group hover:scale-105 duration-300">
                <div className="text-2xl md:text-3xl font-bold text-gradient-ocean group-hover:animate-pulse-soft">Real-time</div>
                <div className="text-sm text-muted-foreground">Alerts</div>
              </div>
            </div>
          </div>

          {/* Enhanced Hero Image */}
          <div className="relative animate-float">
            <div className="relative rounded-2xl overflow-hidden shadow-intelligence hover:shadow-2xl transition-all duration-500">
              <img 
                src={heroImage} 
                alt="N.A.D.I. coastal intelligence command center with real-time ocean monitoring displays and emergency response coordination"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>
            
            {/* Enhanced Floating Feature Cards */}
            <Card className="absolute -bottom-6 -left-6 p-4 glass-card border-accent/30 hover-lift glow-ring">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-accent/20 animate-pulse-soft">
                  <Zap className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Live Processing</div>
                  <div className="text-xs text-muted-foreground">Real-time hazard analysis</div>
                </div>
              </div>
            </Card>
            
            <Card className="absolute -top-6 -right-6 p-4 glass-card border-success/30 hover-lift glow-ring">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-success/20 animate-pulse-soft">
                  <Users className="h-4 w-4 text-success" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Community Powered</div>
                  <div className="text-xs text-muted-foreground">Crowdsourced intelligence</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;