import React, { useState } from 'react';
import { ArrowLeft, Wrench, Eye, EyeOff, Sparkles, Shield, Users, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useAuth } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AuthPage() {
  const { currentView, setCurrentView, setUserRole, setUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    role: 'user',
    specialization: '',
    experience: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    const role = currentView === 'admin-login' ? 'admin' : formData.role;
    setUserRole(role as any);
    setUser({ 
      email: formData.email, 
      firstName: formData.firstName || 'John',
      lastName: formData.lastName || 'Doe',
      role 
    });
    
    switch (role) {
      case 'admin':
        setCurrentView('admin-dashboard');
        break;
      case 'technician':
        setCurrentView('technician-dashboard');
        break;
      default:
        setCurrentView('user-dashboard');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup logic
    setUserRole(formData.role as any);
    setUser({ 
      email: formData.email, 
      firstName: formData.firstName,
      lastName: formData.lastName,
      role: formData.role 
    });
    
    switch (formData.role) {
      case 'technician':
        setCurrentView('technician-dashboard');
        break;
      default:
        setCurrentView('user-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30 animate-float glow-primary"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-30 animate-float glow-accent" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Branding & Info */}
          <div className="hidden lg:block space-y-8 animate-slide-up">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="relative p-4 rounded-2xl luxury-gradient glow-primary luxury-shadow">
                  <Wrench className="h-8 w-8 text-white" />
                  <div className="absolute -top-1 -right-1">
                    <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-bold gradient-text">Fixigo</span>
                  <span className="text-sm text-amber-300 font-medium">Elite Repair Experience</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl font-bold text-white leading-tight">
                  Welcome to the Future of <span className="gradient-text-accent">Device Repair</span>
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed">
                  Join thousands of satisfied customers who trust Fixigo for premium repair services. 
                  Experience luxury, reliability, and expertise like never before.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group hover-lift">
                  <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center glow-primary">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">90-Day Elite Warranty</h3>
                    <p className="text-slate-300">Premium guarantee on all repairs</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 group hover-lift">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center glow-primary">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">50K+ Elite Customers</h3>
                    <p className="text-slate-300">Trusted by professionals worldwide</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 group hover-lift">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center glow-accent">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Master Craftsmen</h3>
                    <p className="text-slate-300">Factory-certified expert technicians</p>
                  </div>
                </div>
              </div>
              
              <div className="relative rounded-3xl overflow-hidden luxury-shadow hover-lift">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1666718623430-da207b018ea3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjB3b3Jrc3BhY2UlMjB0ZWNofGVufDF8fHx8MTc1ODExOTE4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Elite repair workspace"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-xl font-bold">Elite Tech Workspace</p>
                  <p className="text-slate-200 mt-1">State-of-the-art repair facilities</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-300">Now Operating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Side - Auth Form */}
          <div className="w-full max-w-md mx-auto animate-scale-in">
            {/* Back Button */}
            <Button
              variant="ghost"
              className="mb-6 luxury-border hover:bg-primary-light/10 hover:border-primary/30 transition-all duration-300"
              onClick={() => setCurrentView('landing')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>

            <Card className="luxury-card luxury-shadow hover-lift border-0 bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl">
              <CardHeader className="text-center space-y-6 pb-8">
                <div className="flex items-center justify-center space-x-4 mb-8">
                  <div className="relative p-4 rounded-3xl luxury-gradient glow-primary luxury-shadow">
                    <Wrench className="h-8 w-8 text-white" />
                    <div className="absolute -top-2 -right-2">
                      <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold gradient-text">Fixigo</span>
                    <span className="text-sm text-amber-300 font-medium">Elite Service Portal</span>
                  </div>
                </div>
                
                {currentView === 'admin-login' ? (
                  <>
                    <CardTitle className="text-4xl font-bold text-white leading-tight">Executive Access</CardTitle>
                    <CardDescription className="text-slate-300 text-lg">
                      Secure gateway to administrative command center
                    </CardDescription>
                  </>
                ) : (
                  <>
                    <CardTitle className="text-4xl font-bold text-white leading-tight">
                      {currentView === 'login' ? 'Welcome Back, Elite Member' : 'Join the Elite Circle'}
                    </CardTitle>
                    <CardDescription className="text-slate-300 text-lg">
                      {currentView === 'login' 
                        ? 'Access your premium repair dashboard' 
                        : 'Create your exclusive repair experience'
                      }
                    </CardDescription>
                  </>
                )}
              </CardHeader>

              <CardContent className="p-10">
                {currentView === 'admin-login' ? (
                  <form onSubmit={handleLogin} className="space-y-8">
                    <div className="space-y-4">
                      <Label htmlFor="admin-email" className="text-white font-semibold text-sm">Executive Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="executive@fixigo.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="h-14 bg-slate-800/50 border-slate-600 focus:border-amber-400/50 text-white placeholder:text-slate-400 rounded-xl transition-all duration-300 focus:glow-accent"
                        required
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <Label htmlFor="admin-password" className="text-white font-semibold text-sm">Security Passcode</Label>
                      <div className="relative">
                        <Input
                          id="admin-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter executive passcode"
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          className="h-14 bg-slate-800/50 border-slate-600 focus:border-amber-400/50 text-white placeholder:text-slate-400 rounded-xl transition-all duration-300 focus:glow-accent pr-14"
                          required
                        />
                        <button
                          type="button"
                          className="absolute right-4 top-5 text-slate-400 hover:text-amber-400 transition-colors"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-14 bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:scale-[1.02] transition-all duration-300 glow-accent font-bold text-lg rounded-xl"
                    >
                      Enter Command Center
                    </Button>
                  </form>
                ) : (
                  <Tabs value={currentView} onValueChange={setCurrentView} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-slate-800/50 border-slate-600 p-2 h-14 rounded-xl">
                      <TabsTrigger 
                        value="login" 
                        className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300 text-slate-300 font-semibold rounded-lg"
                      >
                        Sign In
                      </TabsTrigger>
                      <TabsTrigger 
                        value="signup" 
                        className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white transition-all duration-300 text-slate-300 font-semibold rounded-lg"
                      >
                        Join Elite
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="login" className="mt-6">
                      <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-3">
                          <Label htmlFor="login-email" className="text-foreground font-medium">Email Address</Label>
                          <Input
                            id="login-email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="h-12 luxury-border focus:border-primary/50 transition-all duration-300"
                            required
                          />
                        </div>
                        
                        <div className="space-y-3">
                          <Label htmlFor="login-password" className="text-foreground font-medium">Password</Label>
                          <div className="relative">
                            <Input
                              id="login-password"
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Enter your password"
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              className="h-12 luxury-border focus:border-primary/50 transition-all duration-300 pr-12"
                              required
                            />
                            <button
                              type="button"
                              className="absolute right-3 top-4 text-muted-foreground hover:text-foreground transition-colors"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="role" className="text-foreground font-medium">Login as</Label>
                          <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                            <SelectTrigger className="h-12 luxury-border focus:border-primary/50">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="user">👤 Customer</SelectItem>
                              <SelectItem value="technician">🔧 Technician</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <Button 
                          type="submit" 
                          className="w-full h-12 luxury-gradient text-white hover:scale-105 transition-all duration-300 glow-primary font-semibold"
                        >
                          Sign In to Fixigo
                        </Button>
                        
                        <div className="text-center">
                          <button
                            type="button"
                            className="text-sm text-primary hover:underline transition-colors"
                            onClick={() => {}}
                          >
                            Forgot your password?
                          </button>
                        </div>
                      </form>
                    </TabsContent>
                    
                    <TabsContent value="signup" className="mt-6">
                      <form onSubmit={handleSignup} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-3">
                            <Label htmlFor="firstName" className="text-foreground font-medium">First Name</Label>
                            <Input
                              id="firstName"
                              placeholder="John"
                              value={formData.firstName}
                              onChange={(e) => handleInputChange('firstName', e.target.value)}
                              className="h-12 luxury-border focus:border-primary/50 transition-all duration-300"
                              required
                            />
                          </div>
                          <div className="space-y-3">
                            <Label htmlFor="lastName" className="text-foreground font-medium">Last Name</Label>
                            <Input
                              id="lastName"
                              placeholder="Doe"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange('lastName', e.target.value)}
                              className="h-12 luxury-border focus:border-primary/50 transition-all duration-300"
                              required
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <Label htmlFor="signup-email" className="text-foreground font-medium">Email Address</Label>
                          <Input
                            id="signup-email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="h-12 luxury-border focus:border-primary/50 transition-all duration-300"
                            required
                          />
                        </div>
                        
                        <div className="space-y-3">
                          <Label htmlFor="phone" className="text-foreground font-medium">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+1 (555) 123-4567"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="h-12 luxury-border focus:border-primary/50 transition-all duration-300"
                            required
                          />
                        </div>

                        <div className="space-y-3">
                          <Label htmlFor="signup-role" className="text-foreground font-medium">I want to join as</Label>
                          <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                            <SelectTrigger className="h-12 luxury-border focus:border-primary/50">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="user">👤 Customer</SelectItem>
                              <SelectItem value="technician">🔧 Technician</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {formData.role === 'technician' && (
                          <>
                            <div className="space-y-3">
                              <Label htmlFor="specialization" className="text-foreground font-medium">Specialization</Label>
                              <Select value={formData.specialization} onValueChange={(value) => handleInputChange('specialization', value)}>
                                <SelectTrigger className="h-12 luxury-border focus:border-primary/50">
                                  <SelectValue placeholder="Select your specialization" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="mobile">📱 Mobile Devices</SelectItem>
                                  <SelectItem value="laptop">💻 Laptops & Computers</SelectItem>
                                  <SelectItem value="tablet">📱 Tablets</SelectItem>
                                  <SelectItem value="smartwatch">⌚ Smartwatches</SelectItem>
                                  <SelectItem value="all">🔧 All Devices</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div className="space-y-3">
                              <Label htmlFor="experience" className="text-foreground font-medium">Years of Experience</Label>
                              <Select value={formData.experience} onValueChange={(value) => handleInputChange('experience', value)}>
                                <SelectTrigger className="h-12 luxury-border focus:border-primary/50">
                                  <SelectValue placeholder="Select experience level" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="1-2">🌟 1-2 years</SelectItem>
                                  <SelectItem value="3-5">⭐ 3-5 years</SelectItem>
                                  <SelectItem value="5-10">🏆 5-10 years</SelectItem>
                                  <SelectItem value="10+">👑 10+ years</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </>
                        )}
                        
                        <div className="space-y-3">
                          <Label htmlFor="signup-password" className="text-foreground font-medium">Password</Label>
                          <div className="relative">
                            <Input
                              id="signup-password"
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Create a strong password"
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              className="h-12 luxury-border focus:border-primary/50 transition-all duration-300 pr-12"
                              required
                            />
                            <button
                              type="button"
                              className="absolute right-3 top-4 text-muted-foreground hover:text-foreground transition-colors"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <Label htmlFor="confirmPassword" className="text-foreground font-medium">Confirm Password</Label>
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                            className="h-12 luxury-border focus:border-primary/50 transition-all duration-300"
                            required
                          />
                        </div>
                        
                        <Button 
                          type="submit" 
                          className="w-full h-12 luxury-gradient text-white hover:scale-105 transition-all duration-300 glow-primary font-semibold"
                        >
                          Create Premium Account
                        </Button>
                      </form>
                    </TabsContent>
                  </Tabs>
                )}

                {currentView !== 'admin-login' && (
                  <div className="mt-8 text-center">
                    <p className="text-sm text-muted-foreground">
                      Need admin access?{' '}
                      <button
                        className="text-primary hover:underline transition-colors font-medium"
                        onClick={() => setCurrentView('admin-login')}
                      >
                        Admin Login
                      </button>
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}