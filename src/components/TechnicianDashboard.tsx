import React, { useState } from 'react';
import { Briefcase, DollarSign, Bell, User, CheckCircle, Clock, XCircle, MapPin, Phone, Star } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

export function TechnicianDashboard() {
  const [activeTab, setActiveTab] = useState('jobs');

  const sidebarItems = [
    { icon: Briefcase, label: 'Jobs', value: 'jobs', badge: '3' },
    { icon: DollarSign, label: 'Earnings', value: 'earnings' },
    { icon: Bell, label: 'Notifications', value: 'notifications', badge: '2' },
    { icon: User, label: 'Profile', value: 'profile' },
  ];

  const pendingJobs = [
    {
      id: 'REP-006',
      customer: 'Alice Johnson',
      device: 'iPhone 15 Pro',
      issue: 'Screen Replacement',
      urgency: 'High',
      location: '123 Main St, Downtown',
      estimatedTime: '2 hours',
      payment: '$149',
      customerRating: 4.8,
      description: 'Screen is completely shattered after dropping the phone. Customer needs it fixed urgently for work.',
    },
    {
      id: 'REP-007',
      customer: 'Bob Smith',
      device: 'MacBook Pro 16"',
      issue: 'Keyboard Repair',
      urgency: 'Medium',
      location: '456 Oak Ave, Midtown',
      estimatedTime: '3 hours',
      payment: '$199',
      customerRating: 4.9,
      description: 'Several keys are not responding properly. Customer reports liquid spill last week.',
    },
    {
      id: 'REP-008',
      customer: 'Carol Davis',
      device: 'Samsung Galaxy Tab',
      issue: 'Battery Replacement',
      urgency: 'Low',
      location: '789 Pine St, Uptown',
      estimatedTime: '1.5 hours',
      payment: '$89',
      customerRating: 4.7,
      description: 'Battery drains very quickly and device shuts down unexpectedly.',
    },
  ];

  const activeJobs = [
    {
      id: 'REP-004',
      customer: 'Mike Johnson',
      device: 'Samsung Galaxy S23',
      issue: 'Water Damage',
      status: 'In Progress',
      startTime: '9:00 AM',
      location: '321 Elm St, East Side',
      progress: 60,
    },
    {
      id: 'REP-005',
      customer: 'Sarah Wilson',
      device: 'MacBook Pro',
      issue: 'Keyboard Repair',
      status: 'Waiting for Parts',
      startTime: '10:30 AM',
      location: '654 Maple Dr, West End',
      progress: 30,
    },
  ];

  const earnings = {
    today: 348,
    thisWeek: 1890,
    thisMonth: 7650,
    totalEarnings: 23420,
    completedJobs: 156,
    averageRating: 4.8,
    recentPayments: [
      { id: 'REP-001', amount: 149, date: '2024-01-15', customer: 'John Doe' },
      { id: 'REP-002', amount: 199, date: '2024-01-14', customer: 'Jane Smith' },
      { id: 'REP-003', amount: 89, date: '2024-01-13', customer: 'Bob Johnson' },
    ],
  };

  const notifications = [
    {
      id: 1,
      title: 'New Job Available',
      message: 'iPhone 14 screen replacement in your area - $149',
      time: '5 minutes ago',
      type: 'info',
    },
    {
      id: 2,
      title: 'Payment Received',
      message: 'Payment of $199 for REP-002 has been processed',
      time: '2 hours ago',
      type: 'success',
    },
  ];

  const renderJobsContent = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Available Jobs</CardTitle>
          <CardDescription>New repair requests in your area</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pendingJobs.map((job) => (
            <div key={job.id} className="border rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{job.device} - {job.issue}</h3>
                  <p className="text-sm text-gray-600">Customer: {job.customer}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm">{job.customerRating}</span>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={job.urgency === 'High' ? 'destructive' : job.urgency === 'Medium' ? 'default' : 'secondary'}>
                    {job.urgency} Priority
                  </Badge>
                  <p className="text-lg font-semibold text-green-600 mt-1">{job.payment}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span>Est. {job.estimatedTime}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600">{job.description}</p>

              <div className="flex space-x-2">
                <Button className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Accept Job
                </Button>
                <Button variant="outline">
                  <XCircle className="h-4 w-4 mr-2" />
                  Decline
                </Button>
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Customer
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active Jobs</CardTitle>
          <CardDescription>Jobs currently in progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeJobs.map((job) => (
            <div key={job.id} className="border rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{job.device} - {job.issue}</h3>
                  <p className="text-sm text-gray-600">Customer: {job.customer}</p>
                  <p className="text-sm text-gray-500">Started: {job.startTime}</p>
                </div>
                <Badge variant={job.status === 'In Progress' ? 'default' : 'secondary'}>
                  {job.status}
                </Badge>
              </div>

              <div className="space-y-2">
                <Label>Update Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Change status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="diagnosing">Diagnosing</SelectItem>
                    <SelectItem value="repairing">Repairing</SelectItem>
                    <SelectItem value="waiting-parts">Waiting for Parts</SelectItem>
                    <SelectItem value="testing">Testing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Update Notes</Label>
                <Textarea placeholder="Add notes about the repair progress..." />
              </div>

              <div className="flex space-x-2">
                <Button className="bg-blue-600 hover:bg-blue-700">Update Status</Button>
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Customer
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderEarningsContent = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today</p>
                <p className="text-2xl font-semibold">${earnings.today}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">This Week</p>
                <p className="text-2xl font-semibold">${earnings.thisWeek}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-semibold">${earnings.thisMonth}</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Earnings</p>
                <p className="text-2xl font-semibold">${earnings.totalEarnings}</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Completed Jobs</span>
              <span className="font-semibold">{earnings.completedJobs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Average Rating</span>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="font-semibold">{earnings.averageRating}</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Success Rate</span>
              <span className="font-semibold">98.5%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Response Time</span>
              <span className="font-semibold">&lt; 15 min</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {earnings.recentPayments.map((payment) => (
                <div key={payment.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{payment.customer}</p>
                    <p className="text-sm text-gray-600">{payment.id} • {payment.date}</p>
                  </div>
                  <p className="font-semibold text-green-600">${payment.amount}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderNotificationsContent = () => (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Stay updated on new jobs and payments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start space-x-4 p-4 border rounded-lg">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                notification.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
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

  const renderProfileContent = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Technician Profile</CardTitle>
          <CardDescription>Manage your professional information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Mike" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Johnson" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="mike.johnson@email.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" defaultValue="+1 (555) 987-6543" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialization">Specialization</Label>
            <Select defaultValue="mobile">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mobile">Mobile Devices</SelectItem>
                <SelectItem value="laptop">Laptops & Computers</SelectItem>
                <SelectItem value="tablet">Tablets</SelectItem>
                <SelectItem value="smartwatch">Smartwatches</SelectItem>
                <SelectItem value="all">All Devices</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="experience">Years of Experience</Label>
            <Select defaultValue="5-10">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-2">1-2 years</SelectItem>
                <SelectItem value="3-5">3-5 years</SelectItem>
                <SelectItem value="5-10">5-10 years</SelectItem>
                <SelectItem value="10+">10+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" defaultValue="Experienced mobile device technician with 7 years in the industry. Specialized in iPhone and Samsung repairs." />
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">Update Profile</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Availability Settings</CardTitle>
          <CardDescription>Manage when you're available for jobs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Working Hours</Label>
            <div className="grid grid-cols-2 gap-4">
              <Select defaultValue="9">
                <SelectTrigger>
                  <SelectValue placeholder="Start time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6">6:00 AM</SelectItem>
                  <SelectItem value="7">7:00 AM</SelectItem>
                  <SelectItem value="8">8:00 AM</SelectItem>
                  <SelectItem value="9">9:00 AM</SelectItem>
                  <SelectItem value="10">10:00 AM</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="18">
                <SelectTrigger>
                  <SelectValue placeholder="End time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="16">4:00 PM</SelectItem>
                  <SelectItem value="17">5:00 PM</SelectItem>
                  <SelectItem value="18">6:00 PM</SelectItem>
                  <SelectItem value="19">7:00 PM</SelectItem>
                  <SelectItem value="20">8:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="serviceRadius">Service Radius (miles)</Label>
            <Select defaultValue="15">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 miles</SelectItem>
                <SelectItem value="10">10 miles</SelectItem>
                <SelectItem value="15">15 miles</SelectItem>
                <SelectItem value="25">25 miles</SelectItem>
                <SelectItem value="50">50 miles</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="bg-blue-600 hover:bg-blue-700">Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return renderJobsContent();
      case 'earnings':
        return renderEarningsContent();
      case 'notifications':
        return renderNotificationsContent();
      case 'profile':
        return renderProfileContent();
      default:
        return renderJobsContent();
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      title="Technician Dashboard"
    >
      {renderContent()}
    </DashboardLayout>
  );
}