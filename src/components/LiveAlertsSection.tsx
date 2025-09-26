import React, { useEffect, useState } from 'react';
import { AlertTriangle, MapPin, Activity, Clock, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface AlertData {
  id: string;
  location: string;
  coordinates: [number, number];
  severity: 'low' | 'medium' | 'high' | 'critical';
  type: string;
  intensity: number;
  timestamp: string;
  reports: number;
}

const LiveAlertsSection = () => {
  const [alerts, setAlerts] = useState<AlertData[]>([
    {
      id: '1',
      location: 'Mumbai Coast',
      coordinates: [19.0760, 72.8777],
      severity: 'critical',
      type: 'Tsunami Warning',
      intensity: 95,
      timestamp: '2 min ago',
      reports: 247
    },
    {
      id: '2',
      location: 'Chennai Coast',
      coordinates: [13.0827, 80.2707],
      severity: 'high',
      type: 'High Waves',
      intensity: 78,
      timestamp: '5 min ago',
      reports: 156
    },
    {
      id: '3',
      location: 'Goa Beaches',
      coordinates: [15.2993, 74.1240],
      severity: 'medium',
      type: 'Strong Currents',
      intensity: 65,
      timestamp: '8 min ago',
      reports: 89
    },
    {
      id: '4',
      location: 'Kochi Port',
      coordinates: [9.9312, 76.2673],
      severity: 'low',
      type: 'Weather Alert',
      intensity: 42,
      timestamp: '12 min ago',
      reports: 34
    },
    {
      id: '5',
      location: 'Visakhapatnam',
      coordinates: [17.6868, 83.2185],
      severity: 'high',
      type: 'Cyclone Warning',
      intensity: 82,
      timestamp: '15 min ago',
      reports: 198
    }
  ]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'hsl(15 85% 55%)'; // Emergency red
      case 'high': return 'hsl(35 90% 55%)'; // Warning orange
      case 'medium': return 'hsl(195 85% 55%)'; // Accent blue
      case 'low': return 'hsl(145 65% 45%)'; // Success green
      default: return 'hsl(200 10% 45%)';
    }
  };

  const getIntensityGradient = (intensity: number) => {
    if (intensity >= 90) return 'from-destructive via-warning to-destructive';
    if (intensity >= 70) return 'from-warning via-accent to-warning';
    if (intensity >= 50) return 'from-accent via-primary to-accent';
    return 'from-success via-accent to-success';
  };

  return (
    <section id="alerts" className="py-20 bg-gradient-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gradient-ocean">
            Live Alerts Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time threat intelligence with AI-powered contouring across India's coastline
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* India Map with Contouring */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  India Coastal Threat Map
                  <Badge variant="secondary" className="ml-auto">
                    <Activity className="h-3 w-3 mr-1" />
                    Live
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="h-full p-4 overflow-hidden">
<div className="relative w-full h-4/5 bg-sky-300 dark:from-slate-900 dark:to-slate-800 rounded-lg overflow-hidden">
                  {/* India Map Visualization */}
                  <svg
                    viewBox="0 0 800 600"
                    className="w-full h-full"
                    style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))' }}
                  >
                    {/* Background Ocean */}
                    <defs>
                      <radialGradient id="oceanGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="hsl(200 80% 90%)" />
                        <stop offset="100%" stopColor="hsl(200 80% 70%)" />
                      </radialGradient>
                      
                      {/* Realistic Contouring Patterns */}
                      <pattern id="noisePattern" patternUnits="userSpaceOnUse" width="4" height="4">
                        <rect width="4" height="4" fill="rgba(255,255,255,0.05)" />
                        <circle cx="2" cy="2" r="0.5" fill="rgba(255,255,255,0.1)" />
                      </pattern>
                      
                      {/* Multi-level contour gradients */}
                      <radialGradient id="criticalCore" cx="50%" cy="50%" r="20%">
                        <stop offset="0%" stopColor="hsl(15 85% 65%)" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="hsl(15 85% 55%)" stopOpacity="0.7" />
                      </radialGradient>
                      
                      <radialGradient id="criticalMid" cx="50%" cy="50%" r="40%">
                        <stop offset="0%" stopColor="hsl(15 85% 55%)" stopOpacity="0.6" />
                        <stop offset="50%" stopColor="hsl(25 85% 55%)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="hsl(35 90% 55%)" stopOpacity="0.3" />
                      </radialGradient>
                      
                      <radialGradient id="criticalOuter" cx="50%" cy="50%" r="70%">
                        <stop offset="0%" stopColor="hsl(35 90% 55%)" stopOpacity="0.3" />
                        <stop offset="50%" stopColor="hsl(195 85% 65%)" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="hsl(195 85% 55%)" stopOpacity="0.1" />
                      </radialGradient>
                      
                      <radialGradient id="highCore" cx="50%" cy="50%" r="25%">
                        <stop offset="0%" stopColor="hsl(35 90% 65%)" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="hsl(35 90% 55%)" stopOpacity="0.6" />
                      </radialGradient>
                      
                      <radialGradient id="highOuter" cx="50%" cy="50%" r="60%">
                        <stop offset="0%" stopColor="hsl(35 90% 55%)" stopOpacity="0.5" />
                        <stop offset="70%" stopColor="hsl(195 85% 55%)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="hsl(195 85% 55%)" stopOpacity="0.1" />
                      </radialGradient>
                      
                      <radialGradient id="mediumCore" cx="50%" cy="50%" r="30%">
                        <stop offset="0%" stopColor="hsl(195 85% 65%)" stopOpacity="0.7" />
                        <stop offset="100%" stopColor="hsl(195 85% 55%)" stopOpacity="0.5" />
                      </radialGradient>
                      
                      <radialGradient id="mediumOuter" cx="50%" cy="50%" r="55%">
                        <stop offset="0%" stopColor="hsl(195 85% 55%)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="hsl(145 65% 45%)" stopOpacity="0.2" />
                      </radialGradient>
                      
                      {/* Wind/Current patterns */}
                      <pattern id="windPattern" patternUnits="userSpaceOnUse" width="20" height="20">
                        <path d="M2,10 Q10,5 18,10 Q10,15 2,10" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                      </pattern>
                      
                      {/* Turbulence filter for organic look */}
                      <filter id="turbulence">
                        <feTurbulence baseFrequency="0.02" numOctaves="3" result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" />
                      </filter>
                    </defs>
                    
                    <rect width="800" height="600" fill="url(#oceanGradient)" />
                    
                    {/* Simplified India Coastline */}
                    <path
                      d="M 200 100 Q 250 80 300 100 L 320 120 Q 350 110 380 130 L 400 150 Q 420 140 450 160 L 480 180 Q 500 170 520 190 L 540 220 Q 550 240 560 260 L 570 300 Q 580 320 570 340 L 560 380 Q 550 400 540 420 L 520 450 Q 500 470 480 460 L 450 450 Q 420 440 400 430 L 380 420 Q 350 410 330 400 L 300 390 Q 270 380 250 370 L 220 350 Q 200 330 190 310 L 185 280 Q 180 250 185 220 L 190 180 Q 195 150 200 120 Z"
                      fill="hsl(var(--muted))"
                      stroke="hsl(var(--border))"
                      strokeWidth="2"
                    />
                    
                    {/* Realistic Contouring Overlays */}
                    {alerts.map((alert, index) => {
                      const x = (alert.coordinates[1] - 68) * 8 + 100; // Longitude to X
                      const y = (28 - alert.coordinates[0]) * 15 + 50; // Latitude to Y
                      const baseRadius = alert.intensity * 1.2;
                      
                      return (
                        <g key={alert.id} filter="url(#turbulence)">
                          {/* Multi-layer realistic contouring */}
                          {alert.severity === 'critical' && (
                            <>
                              {/* Outer contour ring */}
                              <ellipse
                                cx={x}
                                cy={y}
                                rx={baseRadius * 1.8}
                                ry={baseRadius * 1.6}
                                fill="url(#criticalOuter)"
                                opacity="0.6"
                                className="animate-pulse-soft"
                                transform={`rotate(${index * 15} ${x} ${y})`}
                              />
                              {/* Mid contour ring */}
                              <ellipse
                                cx={x}
                                cy={y}
                                rx={baseRadius * 1.3}
                                ry={baseRadius * 1.1}
                                fill="url(#criticalMid)"
                                opacity="0.7"
                                className="animate-pulse-soft"
                                transform={`rotate(${index * -10} ${x} ${y})`}
                              />
                              {/* Core contour */}
                              <circle
                                cx={x}
                                cy={y}
                                r={baseRadius * 0.7}
                                fill="url(#criticalCore)"
                                opacity="0.8"
                                className="animate-pulse-soft"
                              />
                              {/* Contour lines */}
                              {[1.4, 1.0, 0.6].map((scale, i) => (
                                <circle
                                  key={i}
                                  cx={x}
                                  cy={y}
                                  r={baseRadius * scale}
                                  fill="none"
                                  stroke="hsl(15 85% 55%)"
                                  strokeWidth="1"
                                  strokeOpacity={0.4 - i * 0.1}
                                  strokeDasharray="4,2"
                                />
                              ))}
                            </>
                          )}
                          
                          {alert.severity === 'high' && (
                            <>
                              <ellipse
                                cx={x}
                                cy={y}
                                rx={baseRadius * 1.6}
                                ry={baseRadius * 1.3}
                                fill="url(#highOuter)"
                                opacity="0.6"
                                className="animate-pulse-soft"
                                transform={`rotate(${index * 20} ${x} ${y})`}
                              />
                              <circle
                                cx={x}
                                cy={y}
                                r={baseRadius * 0.8}
                                fill="url(#highCore)"
                                opacity="0.7"
                                className="animate-pulse-soft"
                              />
                              {[1.2, 0.8].map((scale, i) => (
                                <circle
                                  key={i}
                                  cx={x}
                                  cy={y}
                                  r={baseRadius * scale}
                                  fill="none"
                                  stroke="hsl(35 90% 55%)"
                                  strokeWidth="1"
                                  strokeOpacity={0.5 - i * 0.15}
                                  strokeDasharray="3,3"
                                />
                              ))}
                            </>
                          )}
                          
                          {alert.severity === 'medium' && (
                            <>
                              <ellipse
                                cx={x}
                                cy={y}
                                rx={baseRadius * 1.4}
                                ry={baseRadius * 1.2}
                                fill="url(#mediumOuter)"
                                opacity="0.5"
                                className="animate-pulse-soft"
                                transform={`rotate(${index * -25} ${x} ${y})`}
                              />
                              <circle
                                cx={x}
                                cy={y}
                                r={baseRadius * 0.6}
                                fill="url(#mediumCore)"
                                opacity="0.6"
                                className="animate-pulse-soft"
                              />
                              <circle
                                cx={x}
                                cy={y}
                                r={baseRadius * 1.0}
                                fill="none"
                                stroke="hsl(195 85% 55%)"
                                strokeWidth="1"
                                strokeOpacity="0.4"
                                strokeDasharray="5,5"
                              />
                            </>
                          )}
                          
                          {alert.severity === 'low' && (
                            <>
                              <circle
                                cx={x}
                                cy={y}
                                r={baseRadius * 1.1}
                                fill="hsl(145 65% 45%)"
                                fillOpacity="0.3"
                                className="animate-pulse-soft"
                              />
                              <circle
                                cx={x}
                                cy={y}
                                r={baseRadius * 0.7}
                                fill="none"
                                stroke="hsl(145 65% 45%)"
                                strokeWidth="1"
                                strokeOpacity="0.5"
                                strokeDasharray="2,4"
                              />
                            </>
                          )}
                          
                          {/* Wind/Current indicators for critical and high alerts */}
                          {(alert.severity === 'critical' || alert.severity === 'high') && (
                            <>
                              {/* Wind arrows */}
                              {[0, 45, 90, 135].map((angle, i) => {
                                const arrowX = x + Math.cos(angle * Math.PI / 180) * baseRadius * 1.5;
                                const arrowY = y + Math.sin(angle * Math.PI / 180) * baseRadius * 1.5;
                                return (
                                  <g key={i} opacity="0.6">
                                    <path
                                      d={`M${arrowX},${arrowY} L${arrowX + 8},${arrowY - 2} L${arrowX + 6},${arrowY} L${arrowX + 8},${arrowY + 2} Z`}
                                      fill="white"
                                      stroke="hsl(var(--foreground))"
                                      strokeWidth="0.5"
                                      transform={`rotate(${angle} ${arrowX} ${arrowY})`}
                                    />
                                  </g>
                                );
                              })}
                            </>
                          )}
                          
                          {/* Central Alert Marker with glow */}
                          <circle
                            cx={x}
                            cy={y}
                            r="12"
                            fill={getSeverityColor(alert.severity)}
                            fillOpacity="0.2"
                            className="animate-pulse-soft"
                          />
                          <circle
                            cx={x}
                            cy={y}
                            r="8"
                            fill={getSeverityColor(alert.severity)}
                            stroke="white"
                            strokeWidth="2"
                            className="transition-smooth hover:scale-110 cursor-pointer shadow-lg"
                            style={{
                              filter: `drop-shadow(0 0 8px ${getSeverityColor(alert.severity)})`
                            }}
                          />
                          
                          {/* Enhanced Intensity Label with background */}
                          <rect
                            x={x - 15}
                            y={y - 35}
                            width="30"
                            height="18"
                            rx="9"
                            fill="rgba(0,0,0,0.7)"
                            stroke="white"
                            strokeWidth="1"
                          />
                          <text
                            x={x}
                            y={y - 24}
                            textAnchor="middle"
                            className="fill-white text-xs font-bold"
                          >
                            {alert.intensity}%
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  
                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm p-4 rounded-lg border">
                    <h4 className="font-semibold mb-2 text-sm">Threat Levels</h4>
                    <div className="space-y-1">
                      {[
                        { level: 'Critical', color: 'hsl(15 85% 55%)', range: '90-100' },
                        { level: 'High', color: 'hsl(35 90% 55%)', range: '70-89' },
                        { level: 'Medium', color: 'hsl(195 85% 55%)', range: '50-69' },
                        { level: 'Low', color: 'hsl(145 65% 45%)', range: '0-49' }
                      ].map((item) => (
                        <div key={item.level} className="flex items-center gap-2 text-xs">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          <span>{item.level} ({item.range})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Alert List Panel */}
          <div className="space-y-4">
            <Card className="shadow-intelligence">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Active Alerts
                  <Badge className="ml-auto">{alerts.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-[500px] overflow-y-auto">
                {alerts
                  .sort((a, b) => b.intensity - a.intensity)
                  .map((alert) => (
                    <div
                      key={alert.id}
                      className="p-4 rounded-lg border bg-card hover:shadow-md transition-smooth cursor-pointer"
                      style={{
                        borderLeft: `4px solid ${getSeverityColor(alert.severity)}`
                      }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-sm">{alert.location}</h4>
                        <Badge
                          variant="secondary"
                          className="text-xs"
                          style={{
                            backgroundColor: getSeverityColor(alert.severity),
                            color: 'white'
                          }}
                        >
                          {alert.severity.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">{alert.type}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {alert.intensity}% intensity
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {alert.timestamp}
                        </div>
                      </div>
                      
                      <div className="mt-2 text-xs text-muted-foreground">
                        {alert.reports} citizen reports
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="text-2xl font-bold text-destructive">
                  {alerts.filter(a => a.severity === 'critical').length}
                </div>
                <div className="text-xs text-muted-foreground">Critical Alerts</div>
              </Card>
              <Card className="p-4">
                <div className="text-2xl font-bold text-accent">
                  {alerts.reduce((sum, a) => sum + a.reports, 0)}
                </div>
                <div className="text-xs text-muted-foreground">Total Reports</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveAlertsSection;