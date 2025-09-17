import React from 'react';
import { Phone, Laptop, Tablet, Watch, MapPin, Star, ArrowRight, Facebook, Twitter, Instagram, Mail, Clock, Shield, Award, Wrench, Sparkles, Zap, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { useAuth } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function LandingPage() {
  const { setCurrentView } = useAuth();

  const services = [
    {
      icon: Phone,
      title: 'Phone Repair',
      description: 'Screen replacement, battery issues, water damage, and more',
      price: 'Starting from $49',
      features: ['Same Day Service', 'Genuine Parts', '90-Day Warranty'],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Laptop,
      title: 'Laptop Repair',
      description: 'Hardware fixes, software issues, virus removal, upgrades',
      price: 'Starting from $79',
      features: ['Expert Diagnosis', 'Data Recovery', 'Performance Boost'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Tablet,
      title: 'Tablet Repair',
      description: 'Screen repair, charging port, software troubleshooting',
      price: 'Starting from $59',
      features: ['Touch Calibration', 'OS Optimization', 'Quick Turnaround'],
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Watch,
      title: 'Smartwatch Repair',
      description: 'Battery replacement, screen repair, water damage',
      price: 'Starting from $39',
      features: ['Water Resistance Test', 'Sensor Calibration', 'Band Replacement'],
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'Business Executive',
      rating: 5,
      comment: 'Absolutely phenomenal service! My iPhone was completely shattered, and they had it looking brand new within 2 hours. The quality is outstanding and the price was very reasonable.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      verified: true,
    },
    {
      name: 'Michael Chen',
      title: 'Software Developer',
      rating: 5,
      comment: 'My MacBook Pro had a complex logic board issue that other shops couldn\'t fix. Fixigo diagnosed it perfectly and had it running better than ever. Truly professional technicians!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      verified: true,
    },
    {
      name: 'Emily Rodriguez',
      title: 'Creative Designer',
      rating: 5,
      comment: 'The attention to detail and customer care is unmatched. They kept me updated throughout the repair process and delivered exactly when promised. Will definitely use again!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      verified: true,
    },
  ];

  const stats = [
    { number: '25K+', label: 'Repairs Completed', icon: Wrench },
    { number: '1,200+', label: 'Certified Technicians', icon: Users },
    { number: '4.9/5', label: 'Customer Rating', icon: Star },
    { number: '98%', label: 'Success Rate', icon: TrendingUp },
  ];

  const features = [
    {
      icon: Clock,
      title: 'Same Day Service',
      description: 'Most repairs completed within hours, not days',
    },
    {
      icon: Shield,
      title: '90-Day Warranty',
      description: 'Industry-leading warranty on all repairs',
    },
    {
      icon: Award,
      title: 'Certified Experts',
      description: 'Factory-trained and certified technicians',
    },
    {
      icon: Zap,
      title: 'Fast Diagnosis',
      description: 'Free diagnosis in under 15 minutes',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pattern-dots overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full">
                  <Sparkles className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Premium Repair Service</span>
                </div>
                
                <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="gradient-text">Luxury</span> Device <br />
                  <span className="text-foreground">Repair</span> <br />
                  <span className="gradient-text-accent">Experience</span>
                </h1>
                
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Transform your broken devices into like-new condition with our premium repair services. 
                  Expert technicians, luxury experience, guaranteed results.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="luxury-gradient text-white hover:scale-105 transition-all duration-300 
                           glow-primary font-semibold px-8 py-4 rounded-2xl text-lg group"
                  onClick={() => setCurrentView('signup')}
                >
                  Start Your Repair Journey
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="luxury-border hover:bg-primary-light/10 hover:border-primary/30 
                           transition-all duration-300 px-8 py-4 rounded-2xl text-lg"
                >
                  Watch Demo
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
                {features.map((feature, index) => (
                  <div key={index} className="text-center space-y-2 animate-fade-in" style={{ animationDelay: `${index * 200}ms` }}>
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto glow-primary">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-sm font-medium text-foreground">{feature.title}</p>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative animate-scale-in">
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1661078483043-6a586b684f17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXBhaXIlMjBzZXJ2aWNlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1ODExODU5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Professional technician at work"
                  className="rounded-3xl luxury-shadow w-full h-[600px] object-cover"
                />
                
                {/* Floating Stats Card */}
                <div className="absolute -bottom-6 -left-6 luxury-card p-6 rounded-2xl animate-float">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">98%</p>
                      <p className="text-sm text-muted-foreground">Success Rate</p>
                    </div>
                  </div>
                </div>

                {/* Floating Rating Card */}
                <div className="absolute -top-6 -right-6 luxury-card p-4 rounded-2xl animate-float" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="font-semibold text-foreground">4.9</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">25,000+ Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <p className="text-3xl font-bold mb-2">{stat.number}</p>
                <p className="text-blue-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Booking Form */}
      <section className="py-20 bg-background-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Start Your <span className="gradient-text">Premium Repair</span>
            </h2>
            <p className="text-lg text-muted-foreground">Get an instant quote and book your repair in minutes</p>
          </div>
          
          <Card className="luxury-card luxury-shadow hover-lift">
            <CardContent className="p-8">
              <form className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Device Type</label>
                  <Select>
                    <SelectTrigger className="luxury-border focus:border-primary/50 h-12">
                      <SelectValue placeholder="Select device" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phone">📱 Phone</SelectItem>
                      <SelectItem value="laptop">💻 Laptop</SelectItem>
                      <SelectItem value="tablet">📱 Tablet</SelectItem>
                      <SelectItem value="smartwatch">⌚ Smartwatch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Issue Type</label>
                  <Select>
                    <SelectTrigger className="luxury-border focus:border-primary/50 h-12">
                      <SelectValue placeholder="Select issue" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="screen">🔨 Screen Damage</SelectItem>
                      <SelectItem value="battery">🔋 Battery Issues</SelectItem>
                      <SelectItem value="water">💧 Water Damage</SelectItem>
                      <SelectItem value="charging">⚡ Charging Problems</SelectItem>
                      <SelectItem value="software">💾 Software Issues</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-4 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Enter ZIP code" 
                      className="pl-10 h-12 luxury-border focus:border-primary/50" 
                    />
                  </div>
                </div>
                
                <div className="flex items-end">
                  <Button className="w-full h-12 luxury-gradient text-white hover:scale-105 transition-all duration-300 glow-primary font-semibold">
                    Get Instant Quote
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our <span className="gradient-text">Premium Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive repair solutions with luxury service standards and expert technicians for all your devices.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="luxury-card hover-lift group cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 glow-primary`}>
                    <service.icon className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-4 border-t luxury-border">
                    <p className="text-lg font-bold gradient-text-primary">{service.price}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-3 luxury-border hover:bg-primary-light/10 hover:border-primary/30"
                    >
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              What Our <span className="gradient-text">Customers Say</span>
            </h2>
            <p className="text-lg text-muted-foreground">Trusted by thousands of satisfied customers worldwide</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="luxury-card hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4 ring-2 ring-primary/20"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                        {testimonial.verified && (
                          <CheckCircle className="h-4 w-4 text-blue-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      <div className="flex mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">"{testimonial.comment}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold text-foreground mb-6">
                About <span className="gradient-text">Fixigo</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  Founded in 2020, Fixigo has revolutionized the device repair industry by combining 
                  cutting-edge technology with luxury service standards. We believe that premium repair 
                  services should be accessible to everyone.
                </p>
                <p>
                  Our mission extends beyond simple repairs – we're dedicated to creating an exceptional 
                  customer experience while promoting sustainability through device restoration. With over 
                  25,000 successful repairs completed, we've established ourselves as the premium choice 
                  for discerning customers.
                </p>
                <p>
                  Every technician in our network undergoes rigorous certification and continuous training 
                  to ensure your devices receive the highest quality care. We use only premium, genuine 
                  parts and provide industry-leading warranties on all our work.
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text-primary">25K+</p>
                  <p className="text-sm text-muted-foreground">Repairs Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text-primary">1,200+</p>
                  <p className="text-sm text-muted-foreground">Certified Technicians</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text-primary">4.9</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6 animate-scale-in">
              <Card className="luxury-card hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center glow-accent">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg">Premium Guarantee</h3>
                      <p className="text-muted-foreground">90-day warranty on all repairs with premium parts</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="luxury-card hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center glow-primary">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg">Express Service</h3>
                      <p className="text-muted-foreground">Same-day and next-day repairs with priority support</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="luxury-card hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center glow-accent">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-lg">Master Technicians</h3>
                      <p className="text-muted-foreground">Factory-certified experts with advanced specializations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Technicians Section */}
      <section id="technicians" className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our <span className="gradient-text">Expert Technicians</span>
            </h2>
            <p className="text-lg text-muted-foreground">Meet some of our certified repair masters</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="luxury-card hover-lift animate-fade-in">
              <CardContent className="p-8 text-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1735875530804-d661ca2001da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWNobmljaWFuJTIwdG9vbHN8ZW58MXx8fHwxNzU4MDgyMDA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Michael Johnson"
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-6 ring-4 ring-primary/20"
                />
                <h3 className="font-bold text-foreground text-lg mb-2">Michael Johnson</h3>
                <p className="gradient-text-primary font-medium mb-2">Senior Mobile Specialist</p>
                <div className="flex items-center justify-center space-x-1 mb-4">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">4.9 (356 reviews)</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Master technician with 10+ years specializing in premium device repairs. 
                  Expert in complex board-level diagnostics and micro-soldering.
                </p>
              </CardContent>
            </Card>
            
            <Card className="luxury-card hover-lift animate-fade-in" style={{ animationDelay: '100ms' }}>
              <CardContent className="p-8 text-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1549807315-f5fa45619e33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYnVzaW5lc3MlMjBtZWV0aW5nfGVufDF8fHx8MTc1ODExODU5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Sarah Williams"
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-6 ring-4 ring-primary/20"
                />
                <h3 className="font-bold text-foreground text-lg mb-2">Sarah Williams</h3>
                <p className="gradient-text-primary font-medium mb-2">Laptop & Computer Expert</p>
                <div className="flex items-center justify-center space-x-1 mb-4">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">4.8 (284 reviews)</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Premium laptop specialist with expertise in MacBook Pro repairs, 
                  logic board diagnostics, and performance optimization.
                </p>
              </CardContent>
            </Card>
            
            <Card className="luxury-card hover-lift animate-fade-in" style={{ animationDelay: '200ms' }}>
              <CardContent className="p-8 text-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1755182528946-1dad8a79f44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNoJTIwd29ya3NwYWNlJTIwcHJlbWl1bXxlbnwxfHx8fDE3NTgxMTg2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="David Chen"
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-6 ring-4 ring-primary/20"
                />
                <h3 className="font-bold text-foreground text-lg mb-2">David Chen</h3>
                <p className="gradient-text-primary font-medium mb-2">Master Diagnostician</p>
                <div className="flex items-center justify-center space-x-1 mb-4">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium">4.9 (412 reviews)</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Advanced diagnostics expert specializing in complex electronic issues 
                  across all device types. 15+ years of industry experience.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Button 
              className="luxury-gradient text-white hover:scale-105 transition-all duration-300 
                       glow-primary font-semibold px-8 py-3 rounded-xl"
              onClick={() => setCurrentView('signup')}
            >
              Join Our Expert Team
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="relative p-3 rounded-2xl luxury-gradient glow-primary">
                  <Wrench className="h-7 w-7 text-white" />
                  <div className="absolute -top-1 -right-1">
                    <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold gradient-text">Fixigo</span>
                  <span className="text-xs text-gray-400 -mt-1">Premium Repair Service</span>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Your trusted partner for luxury device repairs with certified technicians and premium service standards.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <Facebook className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <Twitter className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <Instagram className="h-5 w-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 gradient-text-primary">Services</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="hover:text-white transition-colors cursor-pointer">Premium Phone Repair</li>
                <li className="hover:text-white transition-colors cursor-pointer">Luxury Laptop Service</li>
                <li className="hover:text-white transition-colors cursor-pointer">Tablet Restoration</li>
                <li className="hover:text-white transition-colors cursor-pointer">Smartwatch Care</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 gradient-text-primary">Company</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="hover:text-white transition-colors cursor-pointer">About Fixigo</li>
                <li className="hover:text-white transition-colors cursor-pointer">Expert Technicians</li>
                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact Us</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-6 gradient-text-primary">Contact Info</h3>
              <div className="space-y-4 text-gray-300">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Mail className="h-4 w-4 text-primary" />
                  </div>
                  <span>premium@fixigo.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                  <span>1-800-FIXIGO</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <span>Premium Tech Center, Silicon Valley</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Fixigo Premium Repair Services. All rights reserved. | 
               <span className="text-primary"> Luxury • Reliability • Excellence</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}