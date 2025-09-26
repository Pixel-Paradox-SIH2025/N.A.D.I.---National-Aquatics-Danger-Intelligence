import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Camera, 
  Mic, 
  MapPin, 
  AlertTriangle, 
  Phone, 
  MessageSquare,
  Upload,
  Zap,
  Shield,
  Clock
} from "lucide-react";
import { useState } from "react";

const ReportingInterface = () => {
  const [selectedMethod, setSelectedMethod] = useState("app");
  
  const reportingMethods = [
    {
      id: "app",
      title: "Mobile/Web App",
      icon: Camera,
      description: "Full-featured reporting with multimedia support",
      features: ["Photo/Video Upload", "Voice Recording", "GPS Tracking", "Real-time Validation"]
    },
    {
      id: "sms",
      title: "SMS Reporting",
      icon: MessageSquare,
      description: "Simple text-based reporting for universal access",
      features: ["Works on any phone", "Location via SMS", "Quick confirmation", "Multi-language"]
    },
    {
      id: "call",
      title: "Call Center",
      icon: Phone,
      description: "Speak directly with trained emergency agents",
      features: ["24/7 Availability", "Professional assistance", "Immediate response", "Multi-language"]
    }
  ];

  const hazardTypes = [
    "Tsunami Warning",
    "High Waves/Storm Surge", 
    "Coastal Flooding",
    "Rip Currents",
    "Marine Debris",
    "Oil Spill",
    "Unusual Marine Life Behavior",
    "Other"
  ];

  return (
    <section id="report" className="py-20 gradient-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="px-4 py-2">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Citizen Reporting System
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold">
            Report Ocean Hazards
            <span className="text-gradient-ocean block">Choose Your Preferred Method</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Multiple ways to report ensure everyone can contribute to coastal safety, 
            regardless of their device or technical expertise.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Method Selection */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-semibold mb-6">Reporting Methods</h3>
            {reportingMethods.map((method) => (
              <Card 
                key={method.id}
                className={`cursor-pointer transition-all w-[90%] md:w-full duration-300 hover:shadow-intelligence ${
                  selectedMethod === method.id ? 'ring-2 ring-accent border-accent' : ''
                }`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      selectedMethod === method.id ? 'bg-accent text-white' : 'bg-accent/10 text-accent'
                    }`}>
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{method.title}</CardTitle>
                      <CardDescription className="text-xs">{method.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-2 gap-1">
                    {method.features.map((feature, index) => (
                      <div key={index} className="text-xs text-muted-foreground flex items-center">
                        <div className="w-1 h-1 rounded-full bg-accent mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Emergency Contact */}
            <Card className="w-[90%] md:w-full border-destructive/20 bg-destructive/5">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Emergency Hotline
                </CardTitle>
                <CardDescription>For immediate life-threatening situations</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="emergency" className="w-full" size="lg">
                  <Phone className="h-4 w-4" />
                  Call 1800-NADI-SOS
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Reporting Form */}
          <div className="lg:col-span-2 w-[95%] md:w-full">
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-accent" />
                  Ocean Hazard Report
                </CardTitle>
                <CardDescription>
                  Your report will be analyzed by our AI system and verified before alerting authorities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Hazard Type */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Hazard Type *</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select the type of hazard you're reporting" />
                    </SelectTrigger>
                    <SelectContent>
                      {hazardTypes.map((type) => (
                        <SelectItem key={type} value={type.toLowerCase()}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location *</label>
                  <div className="flex space-x-2">
                    <Input placeholder="Enter location or address" className="flex-1" />
                    <Button variant="outline" size="icon">
                      <MapPin className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description *</label>
                  <Textarea 
                    placeholder="Describe what you're observing in detail. Include time, conditions, and any relevant information..."
                    rows={4}
                  />
                </div>

                {/* Media Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Evidence (Photos/Videos)</label>
                  <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-accent transition-colors">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Drop files here or click to upload photos/videos
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Supported: JPG, PNG, MP4, MOV (Max 20MB each)
                    </p>
                  </div>
                </div>

                {/* Voice Recording */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Voice Description</label>
                  <Button variant="outline" className="w-full justify-start">
                    <Mic className="h-4 w-4 mr-2" />
                    Click to record voice message
                    <Badge variant="secondary" className="ml-auto">Optional</Badge>
                  </Button>
                </div>

                {/* Contact Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Name</label>
                    <Input placeholder="Full name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                {/* Priority Level */}
                <Card className="border-warning/20 bg-warning/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-5 w-5 text-warning" />
                        <span className="font-medium">Urgency Level</span>
                      </div>
                      <Select defaultValue="medium">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="critical">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Submit Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button variant="hero" size="lg" className="flex-1 text-lg">
                    <Shield className="h-4 w-4" />
                    Submit Report
                  </Button>
                  <Button variant="outline" size="lg">
                    Save as Draft
                  </Button>
                </div>

                {/* Info */}
                <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg p-3">
                  <p>
                    ℹ️ Your report will be processed by our AI system for verification and 
                    immediately shared with relevant authorities if deemed urgent. 
                    You'll receive confirmation via SMS/email within 5 minutes.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportingInterface;