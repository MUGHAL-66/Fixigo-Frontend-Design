import React, { useState } from 'react';
import { User, Calendar, MapPin, MessageCircle, Bell, Clock, CheckCircle, Truck, Wrench, Star, Phone, Laptop, Tablet, Watch, TrendingUp, Award, Shield, Zap } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState('profile');

  const sidebarItems = [
    { icon: User, label: 'Profile', value: 'profile' },
    { icon: Calendar, label: 'Book Service', value: 'book-service' },
    { icon: MapPin, label: 'Track Service', value: 'track-service', badge: '2' },
    { icon: Bell, label: 'Notifications', value: 'notifications', badge: '5' },
    { icon: MessageCircle, label: 'Support Chat', value: 'support' },
  ];

  const repairHistory = [
    {
      id: 'REP-001',
      device: 'iPhone 14 Pro',
      issue: 'Screen Replacement',
      date: '2024-01-15',
      status: 'Completed',
      cost: '$149',
    },
    {
      id: 'REP-002',
      device: 'MacBook Air',
      issue: 'Battery Replacement',
      date: '2024-01-10',
      status: 'Completed',
      cost: '$199',
    },
    {
      id: 'REP-003',
      device: 'iPad Pro',
      issue: 'Charging Port',
      date: '2024-01-05',
      status: 'Completed',
      cost: '$89',
    },
  ];

  const activeRepairs = [
    {
      id: 'REP-004',
      device: 'Samsung Galaxy S23',
      issue: 'Water Damage',
      technician: 'Mike Johnson',
      status: 'In Progress',
      progress: 60,
      estimatedCompletion: '2024-01-20',
    },
    {
      id: 'REP-005',
      device: 'MacBook Pro',
      issue: 'Keyboard Repair',
      technician: 'Sarah Wilson',
      status: 'Pending Parts',
      progress: 30,
      estimatedCompletion: '2024-01-22',
    },
  ];

  const notifications = [
    {
      id: 1,
      title: 'Repair Completed',
      message: 'Your iPhone 14 Pro screen replacement is ready for pickup',
      time: '2 hours ago',
      type: 'success',
    },
    {
      id: 2,
      title: 'Technician Assigned',
      message: 'Mike Johnson has been assigned to your Samsung Galaxy S23 repair',
      time: '5 hours ago',
      type: 'info',
    },
    {
      id: 3,
      title: 'Parts Ordered',
      message: 'Parts for your MacBook Pro keyboard repair have been ordered',
      time: '1 day ago',
      type: 'warning',
    },
    {
      id: 4,
      title: 'Payment Processed',
      message: 'Payment of $149 for REP-001 has been processed successfully',
      time: '2 days ago',
      type: 'success',
    },
    {
      id: 5,
      title: 'Service Reminder',
      message: 'Your device warranty expires in 30 days',
      time: '3 days ago',
      type: 'info',
    },
  ];

  const renderProfileContent = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your account details and preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="John" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="john.doe@email.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Textarea id="address" defaultValue="123 Main St, Anytown, ST 12345" />
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">Update Profile</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Repair History</CardTitle>
          <CardDescription>View your previous repair requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {repairHistory.map((repair) => (
              <div key={repair.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">{repair.device}</h4>
                  <p className="text-sm text-gray-600">{repair.issue}</p>
                  <p className="text-sm text-gray-500">{repair.date}</p>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    {repair.status}
                  </Badge>
                  <p className="text-sm font-medium mt-1">{repair.cost}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderBookServiceContent = () => (
    <Card>
      <CardHeader>
        <CardTitle>Book a Repair Service</CardTitle>
        <CardDescription>Schedule a repair for your device</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="deviceType">Device Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select your device" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="phone">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>Smartphone</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="laptop">
                    <div className="flex items-center space-x-2">
                      <Laptop className="h-4 w-4" />
                      <span>Laptop</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="tablet">
                    <div className="flex items-center space-x-2">
                      <Tablet className="h-4 w-4" />
                      <span>Tablet</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="smartwatch">
                    <div className="flex items-center space-x-2">
                      <Watch className="h-4 w-4" />
                      <span>Smartwatch</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deviceModel">Device Model</Label>
              <Input id="deviceModel" placeholder="e.g., iPhone 14 Pro, MacBook Air M2" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="issueType">Issue Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="What's the problem?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="screen">Screen Damage</SelectItem>
                  <SelectItem value="battery">Battery Issues</SelectItem>
                  <SelectItem value="charging">Charging Problems</SelectItem>
                  <SelectItem value="water">Water Damage</SelectItem>
                  <SelectItem value="software">Software Issues</SelectItem>
                  <SelectItem value="audio">Audio Problems</SelectItem>
                  <SelectItem value="camera">Camera Issues</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Problem Description</Label>
              <Textarea
                id="description"
                placeholder="Please describe the issue in detail..."
                rows={4}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="urgency">Urgency Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="How urgent is this?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Can wait a few days</SelectItem>
                  <SelectItem value="medium">Medium - Within 24-48 hours</SelectItem>
                  <SelectItem value="high">High - Same day service needed</SelectItem>
                  <SelectItem value="emergency">Emergency - ASAP</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredDate">Preferred Date</Label>
              <Input id="preferredDate" type="date" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredTime">Preferred Time</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                  <SelectItem value="evening">Evening (5 PM - 8 PM)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Service Location</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Where should we service your device?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pickup">Pickup from my location</SelectItem>
                  <SelectItem value="shop">Bring to repair shop</SelectItem>
                  <SelectItem value="onsite">On-site repair</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" placeholder="Enter your address for pickup/on-site service" />
            </div>
          </div>
        </div>

        <Separator />

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium mb-2">Estimated Cost</h3>
          <p className="text-2xl font-semibold text-blue-600">$79 - $149</p>
          <p className="text-sm text-gray-600 mt-1">
            Final cost will be determined after diagnosis. No charge if we can't fix it.
          </p>
        </div>

        <div className="flex justify-end space-x-4">
          <Button variant="outline">Save as Draft</Button>
          <Button className="bg-blue-600 hover:bg-blue-700">Submit Repair Request</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderTrackServiceContent = () => (
    <div className="space-y-6">
      {activeRepairs.map((repair) => (
        <Card key={repair.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <span>{repair.device}</span>
                  <Badge variant={repair.status === 'In Progress' ? 'default' : 'secondary'}>
                    {repair.status}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Repair ID: {repair.id} • Issue: {repair.issue}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                Contact Technician
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span>Technician: {repair.technician}</span>
              <span>Est. Completion: {repair.estimatedCompletion}</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <span>{repair.progress}%</span>
              </div>
              <Progress value={repair.progress} className="w-full" />
            </div>

            <div className="grid grid-cols-4 gap-4 pt-4">
              <div className="text-center">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
                <p className="text-xs">Received</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  repair.progress >= 25 ? 'bg-blue-600' : 'bg-gray-200'
                }`}>
                  <Wrench className={`h-4 w-4 ${repair.progress >= 25 ? 'text-white' : 'text-gray-400'}`} />
                </div>
                <p className="text-xs">Diagnosing</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  repair.progress >= 50 ? 'bg-blue-600' : 'bg-gray-200'
                }`}>
                  <Clock className={`h-4 w-4 ${repair.progress >= 50 ? 'text-white' : 'text-gray-400'}`} />
                </div>
                <p className="text-xs">Repairing</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 ${
                  repair.progress >= 100 ? 'bg-blue-600' : 'bg-gray-200'
                }`}>
                  <Truck className={`h-4 w-4 ${repair.progress >= 100 ? 'text-white' : 'text-gray-400'}`} />
                </div>
                <p className="text-xs">Ready</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  const renderNotificationsContent = () => (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Stay updated on your repair status and account activity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start space-x-4 p-4 border rounded-lg">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                notification.type === 'success' ? 'bg-green-500' :
                notification.type === 'warning' ? 'bg-yellow-500' :
                'bg-blue-500'
              }`} />
              <div className="flex-1">
                <h4 className="font-medium">{notification.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderSupportContent = () => (
    <Card>
      <CardHeader>
        <CardTitle>Support Chat</CardTitle>
        <CardDescription>Get help from our customer support team</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-96 border rounded-lg p-4 bg-gray-50 mb-4 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                <p className="text-sm">Hello! How can I help you today?</p>
                <p className="text-xs text-gray-500 mt-1">Support Team • 2:30 PM</p>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="bg-blue-600 text-white p-3 rounded-lg max-w-xs">
                <p className="text-sm">Hi, I have a question about my repair status.</p>
                <p className="text-xs opacity-75 mt-1">You • 2:32 PM</p>
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                <p className="text-sm">I'd be happy to help! Can you provide your repair ID?</p>
                <p className="text-xs text-gray-500 mt-1">Support Team • 2:33 PM</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex space-x-2">
          <Input placeholder="Type your message..." className="flex-1" />
          <Button className="bg-blue-600 hover:bg-blue-700">Send</Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileContent();
      case 'book-service':
        return renderBookServiceContent();
      case 'track-service':
        return renderTrackServiceContent();
      case 'notifications':
        return renderNotificationsContent();
      case 'support':
        return renderSupportContent();
      default:
        return renderProfileContent();
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      title="Customer Dashboard"
    >
      {renderContent()}
    </DashboardLayout>
  );
}