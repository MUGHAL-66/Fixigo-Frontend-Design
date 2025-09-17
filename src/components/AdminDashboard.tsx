import React, { useState } from 'react';
import { Users, Wrench, Settings, BarChart3, Bell, Search, Plus, Edit, Trash2, Eye, CheckCircle, XCircle, Star } from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('manage-users');

  const sidebarItems = [
    { icon: Users, label: 'Manage Users', value: 'manage-users' },
    { icon: Wrench, label: 'Manage Technicians', value: 'manage-technicians' },
    { icon: Settings, label: 'Manage Services', value: 'manage-services' },
    { icon: BarChart3, label: 'Reports', value: 'reports' },
    { icon: Bell, label: 'Notifications', value: 'notifications', badge: '8' },
  ];

  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 (555) 123-4567',
      joinDate: '2024-01-10',
      totalRepairs: 5,
      status: 'Active',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@email.com',
      phone: '+1 (555) 234-5678',
      joinDate: '2024-01-05',
      totalRepairs: 8,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob.johnson@email.com',
      phone: '+1 (555) 345-6789',
      joinDate: '2023-12-20',
      totalRepairs: 12,
      status: 'Inactive',
    },
  ];

  const technicians = [
    {
      id: 1,
      name: 'Mike Johnson',
      email: 'mike.johnson@email.com',
      phone: '+1 (555) 987-6543',
      specialization: 'Mobile Devices',
      experience: '5-10 years',
      rating: 4.8,
      completedJobs: 156,
      earnings: 23420,
      status: 'Active',
      joinDate: '2023-06-15',
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      phone: '+1 (555) 876-5432',
      specialization: 'Laptops & Computers',
      experience: '3-5 years',
      rating: 4.9,
      completedJobs: 98,
      earnings: 15680,
      status: 'Active',
      joinDate: '2023-08-20',
    },
    {
      id: 3,
      name: 'David Brown',
      email: 'david.brown@email.com',
      phone: '+1 (555) 765-4321',
      specialization: 'All Devices',
      experience: '10+ years',
      rating: 4.7,
      completedJobs: 203,
      earnings: 31250,
      status: 'Suspended',
      joinDate: '2023-03-10',
    },
  ];

  const services = [
    {
      id: 1,
      name: 'Screen Replacement',
      category: 'Phone',
      basePrice: 149,
      timeEstimate: '2 hours',
      description: 'Complete screen replacement including LCD and touch digitizer',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Battery Replacement',
      category: 'Phone',
      basePrice: 79,
      timeEstimate: '1 hour',
      description: 'Original battery replacement with 1-year warranty',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Keyboard Repair',
      category: 'Laptop',
      basePrice: 199,
      timeEstimate: '3 hours',
      description: 'Individual key or full keyboard replacement',
      status: 'Active',
    },
    {
      id: 4,
      name: 'Water Damage Recovery',
      category: 'All',
      basePrice: 299,
      timeEstimate: '4-6 hours',
      description: 'Complete device inspection and component replacement',
      status: 'Active',
    },
  ];

  const reports = {
    totalBookings: 1247,
    totalRevenue: 156789,
    activeTechnicians: 23,
    averageRating: 4.8,
    monthlyBookings: [
      { month: 'Jan', bookings: 145, revenue: 18560 },
      { month: 'Feb', bookings: 167, revenue: 21450 },
      { month: 'Mar', bookings: 189, revenue: 24320 },
      { month: 'Apr', bookings: 201, revenue: 26780 },
      { month: 'May', bookings: 223, revenue: 29890 },
      { month: 'Jun', bookings: 245, revenue: 32100 },
    ],
    topTechnicians: [
      { name: 'Mike Johnson', earnings: 23420, rating: 4.8, jobs: 156 },
      { name: 'Sarah Wilson', earnings: 15680, rating: 4.9, jobs: 98 },
      { name: 'David Brown', earnings: 31250, rating: 4.7, jobs: 203 },
    ],
  };

  const notifications = [
    {
      id: 1,
      title: 'New Technician Application',
      message: 'Alex Martinez has applied to join as a technician',
      time: '10 minutes ago',
      type: 'info',
      action: 'review',
    },
    {
      id: 2,
      title: 'Customer Complaint',
      message: 'Complaint filed against technician #156 - requires investigation',
      time: '1 hour ago',
      type: 'warning',
      action: 'investigate',
    },
    {
      id: 3,
      title: 'High Volume Alert',
      message: 'Unusually high booking volume today - consider allocating more technicians',
      time: '2 hours ago',
      type: 'info',
      action: 'view',
    },
    {
      id: 4,
      title: 'Payment Issue',
      message: 'Payment processing failed for booking #REP-089',
      time: '3 hours ago',
      type: 'error',
      action: 'resolve',
    },
  ];

  const renderManageUsersContent = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Customer Management</CardTitle>
              <CardDescription>Manage customer accounts and view their activity</CardDescription>
            </div>
            <div className="flex space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input placeholder="Search customers..." className="pl-10 w-64" />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Customer
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Total Repairs</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.joinDate}</TableCell>
                  <TableCell>{user.totalRepairs}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderManageTechniciansContent = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Technician Management</CardTitle>
              <CardDescription>Manage technician accounts and monitor their performance</CardDescription>
            </div>
            <div className="flex space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input placeholder="Search technicians..." className="pl-10 w-64" />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Technician
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Technician</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Jobs Completed</TableHead>
                <TableHead>Total Earnings</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {technicians.map((tech) => (
                <TableRow key={tech.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{tech.name}</p>
                      <p className="text-sm text-gray-600">{tech.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{tech.specialization}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span>{tech.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell>{tech.completedJobs}</TableCell>
                  <TableCell>${tech.earnings.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={
                      tech.status === 'Active' ? 'default' : 
                      tech.status === 'Suspended' ? 'destructive' : 'secondary'
                    }>
                      {tech.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      {tech.status === 'Active' ? (
                        <Button variant="outline" size="sm">
                          <XCircle className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderManageServicesContent = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Service & Pricing Management</CardTitle>
              <CardDescription>Manage available services and their pricing</CardDescription>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Service</DialogTitle>
                  <DialogDescription>Create a new repair service</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="serviceName">Service Name</Label>
                    <Input id="serviceName" placeholder="e.g., Screen Replacement" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="laptop">Laptop</SelectItem>
                        <SelectItem value="tablet">Tablet</SelectItem>
                        <SelectItem value="smartwatch">Smartwatch</SelectItem>
                        <SelectItem value="all">All Devices</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="basePrice">Base Price ($)</Label>
                    <Input id="basePrice" type="number" placeholder="149" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeEstimate">Time Estimate</Label>
                    <Input id="timeEstimate" placeholder="e.g., 2 hours" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="serviceDescription">Description</Label>
                    <Textarea id="serviceDescription" placeholder="Describe the service..." />
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Add Service</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Base Price</TableHead>
                <TableHead>Time Estimate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{service.name}</p>
                      <p className="text-sm text-gray-600">{service.description}</p>
                    </div>
                  </TableCell>
                  <TableCell>{service.category}</TableCell>
                  <TableCell>${service.basePrice}</TableCell>
                  <TableCell>{service.timeEstimate}</TableCell>
                  <TableCell>
                    <Badge variant="default">{service.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderReportsContent = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Bookings</p>
                <p className="text-2xl font-semibold">{reports.totalBookings}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-semibold">${reports.totalRevenue.toLocaleString()}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Technicians</p>
                <p className="text-2xl font-semibold">{reports.activeTechnicians}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Rating</p>
                <p className="text-2xl font-semibold">{reports.averageRating}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.monthlyBookings.map((month) => (
                <div key={month.month} className="flex justify-between items-center">
                  <span className="font-medium">{month.month}</span>
                  <div className="text-right">
                    <p className="font-semibold">{month.bookings} bookings</p>
                    <p className="text-sm text-green-600">${month.revenue.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performing Technicians</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.topTechnicians.map((tech, index) => (
                <div key={tech.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-blue-600">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium">{tech.name}</p>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-600">{tech.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${tech.earnings.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">{tech.jobs} jobs</p>
                  </div>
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
        <CardTitle>System Notifications</CardTitle>
        <CardDescription>Monitor important system events and alerts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div key={notification.id} className="flex items-start justify-between p-4 border rounded-lg">
              <div className="flex items-start space-x-4">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  notification.type === 'error' ? 'bg-red-500' :
                  notification.type === 'warning' ? 'bg-yellow-500' :
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <h4 className="font-medium">{notification.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                {notification.action === 'review' && 'Review'}
                {notification.action === 'investigate' && 'Investigate'}
                {notification.action === 'view' && 'View'}
                {notification.action === 'resolve' && 'Resolve'}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'manage-users':
        return renderManageUsersContent();
      case 'manage-technicians':
        return renderManageTechniciansContent();
      case 'manage-services':
        return renderManageServicesContent();
      case 'reports':
        return renderReportsContent();
      case 'notifications':
        return renderNotificationsContent();
      default:
        return renderManageUsersContent();
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      title="Admin Dashboard"
    >
      {renderContent()}
    </DashboardLayout>
  );
}