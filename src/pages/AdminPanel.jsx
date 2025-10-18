import React, { useState, useEffect } from "react";
import { User } from "@/api/entities";
import { FoodItem } from "@/api/entities";
import { SupportTicket } from "@/api/entities";
import { base44 } from "@/api/base44Client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Users, 
  Package, 
  Ticket, 
  Mail, 
  Shield, 
  Trash2, 
  XCircle, 
  RefreshCw, 
  Crown,
  Calendar,
  Send,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { loadUserSafely } from "../components/utils/userCache";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const OWNER_EMAIL = 'simonkesete27@gmail.com';

export default function AdminPanel() {
  const [currentUser, setCurrentUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [allTickets, setAllTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showSubscriptionDialog, setShowSubscriptionDialog] = useState(false);
  const [newSubscriptionPlan, setNewSubscriptionPlan] = useState('free');
  
  // Email blast state
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [selectedRecipients, setSelectedRecipients] = useState([]);
  const [sendingEmail, setSendingEmail] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const user = await loadUserSafely(User);
      
      if (user.email !== OWNER_EMAIL) {
        navigate(createPageUrl('Dashboard'));
        return;
      }

      setCurrentUser(user);
      await loadAllData();
    } catch (error) {
      console.error("Admin access check failed:", error);
      navigate(createPageUrl('Dashboard'));
    }
  };

  const loadAllData = async () => {
    try {
      const [usersRes, itemsRes, ticketsRes] = await Promise.all([
        base44.functions.invoke('adminOperations', { action: 'getAllUsers' }),
        base44.functions.invoke('adminOperations', { action: 'getAllItems' }),
        base44.functions.invoke('adminOperations', { action: 'getAllTickets' })
      ]);

      setAllUsers(usersRes.data.data || []);
      setAllItems(itemsRes.data.data || []);
      setAllTickets(ticketsRes.data.data || []);
      setLoading(false);
    } catch (error) {
      console.error("Failed to load admin data:", error);
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!selectedUser) return;

    try {
      await base44.functions.invoke('adminOperations', {
        action: 'deleteUserAccount',
        data: { 
          userId: selectedUser.id,
          userEmail: selectedUser.email 
        }
      });

      alert(`✅ Deleted account for ${selectedUser.full_name}`);
      setShowDeleteDialog(false);
      setSelectedUser(null);
      await loadAllData();
    } catch (error) {
      console.error('Failed to delete account:', error);
      alert('Failed to delete account');
    }
  };

  const handleResetAccount = async () => {
    if (!selectedUser) return;

    try {
      await base44.functions.invoke('adminOperations', {
        action: 'resetUserAccount',
        data: { 
          userId: selectedUser.id,
          userEmail: selectedUser.email 
        }
      });

      alert(`✅ Reset account for ${selectedUser.full_name} - All items deleted, subscription reset to free`);
      setShowResetDialog(false);
      setSelectedUser(null);
      await loadAllData();
    } catch (error) {
      console.error('Failed to reset account:', error);
      alert('Failed to reset account');
    }
  };

  const handleUpdateSubscription = async () => {
    if (!selectedUser) return;

    try {
      const endDate = newSubscriptionPlan !== 'free' 
        ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() 
        : null;

      await base44.functions.invoke('adminOperations', {
        action: 'updateUserSubscription',
        data: { 
          userId: selectedUser.id,
          plan: newSubscriptionPlan,
          endDate
        }
      });

      alert(`✅ Updated subscription for ${selectedUser.full_name} to ${newSubscriptionPlan.toUpperCase()}`);
      setShowSubscriptionDialog(false);
      setSelectedUser(null);
      setNewSubscriptionPlan('free');
      await loadAllData();
    } catch (error) {
      console.error('Failed to update subscription:', error);
      alert('Failed to update subscription');
    }
  };

  const handleDeleteItem = async (itemId, itemName) => {
    if (!confirm(`Delete "${itemName}"? This cannot be undone.`)) return;

    try {
      await base44.functions.invoke('adminOperations', {
        action: 'deleteItem',
        data: { itemId }
      });

      alert('✅ Item deleted successfully!');
      await loadAllData();
    } catch (error) {
      console.error('Failed to delete item:', error);
      alert('Failed to delete item');
    }
  };

  const handleSelectAll = () => {
    if (selectedRecipients.length === allUsers.length) {
      setSelectedRecipients([]);
    } else {
      setSelectedRecipients(allUsers.map(u => u.email));
    }
  };

  const toggleRecipient = (email) => {
    if (selectedRecipients.includes(email)) {
      setSelectedRecipients(selectedRecipients.filter(e => e !== email));
    } else {
      setSelectedRecipients([...selectedRecipients, email]);
    }
  };

  const handleSendBulkEmail = async () => {
    if (!emailSubject || !emailBody) {
      alert('Please fill in subject and body');
      return;
    }

    if (selectedRecipients.length === 0) {
      alert('Please select at least one recipient');
      return;
    }

    if (!confirm(`Send email to ${selectedRecipients.length} users?`)) return;

    setSendingEmail(true);
    try {
      await base44.functions.invoke('adminOperations', {
        action: 'sendBulkEmail',
        data: {
          subject: emailSubject,
          body: emailBody,
          recipients: selectedRecipients
        }
      });

      alert(`✅ Successfully sent ${selectedRecipients.length} emails!`);
      setEmailSubject('');
      setEmailBody('');
      setSelectedRecipients([]);
    } catch (error) {
      console.error('Failed to send emails:', error);
      alert('Failed to send emails');
    } finally {
      setSendingEmail(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-slate-500"></div>
      </div>
    );
  }

  const stats = {
    totalUsers: allUsers.length,
    activeUsers: allUsers.filter(u => u.subscription_plan && u.subscription_plan !== 'free').length,
    totalItems: allItems.length,
    openTickets: allTickets.filter(t => t.status === 'open' || t.status === 'in_progress').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-10 h-10 text-slate-700" />
            <h1 className="text-4xl font-black bg-gradient-to-r from-slate-700 to-gray-900 bg-clip-text text-transparent">
              Admin Panel
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Manage users, monitor activity, and send updates</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Total Users</p>
                  <p className="text-3xl font-black text-blue-600">{stats.totalUsers}</p>
                </div>
                <Users className="w-12 h-12 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Active Subscriptions</p>
                  <p className="text-3xl font-black text-green-600">{stats.activeUsers}</p>
                </div>
                <Crown className="w-12 h-12 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Total Items</p>
                  <p className="text-3xl font-black text-purple-600">{stats.totalItems}</p>
                </div>
                <Package className="w-12 h-12 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-red-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-semibold">Open Tickets</p>
                  <p className="text-3xl font-black text-orange-600">{stats.openTickets}</p>
                </div>
                <Ticket className="w-12 h-12 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="users" className="text-base">Users</TabsTrigger>
            <TabsTrigger value="emails" className="text-base">
              <Mail className="w-4 h-4 mr-2" />
              Email Blast
            </TabsTrigger>
            <TabsTrigger value="items" className="text-base">Items</TabsTrigger>
            <TabsTrigger value="tickets" className="text-base">Tickets</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>Manage user accounts and subscriptions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-all">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-bold text-lg">{user.full_name || user.email}</p>
                          {user.email === OWNER_EMAIL && (
                            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                              <Shield className="w-3 h-3 mr-1" />
                              Owner
                            </Badge>
                          )}
                          <Badge className={
                            user.subscription_plan === 'annual' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                            user.subscription_plan === 'quarterly' || user.subscription_plan === 'monthly' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }>
                            {user.subscription_plan || 'free'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {user.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Joined {new Date(user.created_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      
                      {user.email !== OWNER_EMAIL && (
                        <div className="flex gap-2 flex-wrap">
                          <Button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowSubscriptionDialog(true);
                            }}
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            <Crown className="w-4 h-4 mr-1" />
                            Subscription
                          </Button>
                          
                          <Button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowResetDialog(true);
                            }}
                            size="sm"
                            variant="outline"
                            className="border-orange-300 text-orange-600 hover:bg-orange-50"
                          >
                            <RefreshCw className="w-4 h-4 mr-1" />
                            Reset
                          </Button>
                          
                          <Button
                            onClick={() => {
                              setSelectedUser(user);
                              setShowDeleteDialog(true);
                            }}
                            size="sm"
                            variant="destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="emails">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-6 h-6 text-blue-600" />
                  Send Email Blast
                </CardTitle>
                <CardDescription>Send announcements and updates to all users</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="subject" className="text-base font-semibold">Email Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="e.g., 🎉 SoonGon New Features Released!"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="body" className="text-base font-semibold">Email Body *</Label>
                    <Textarea
                      id="body"
                      placeholder="Write your email message here... You can use HTML for formatting."
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      className="mt-2 min-h-[200px]"
                    />
                    <p className="text-sm text-gray-500 mt-2">💡 Tip: Use HTML for formatting (bold, links, etc.)</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Label className="text-base font-semibold">Select Recipients ({selectedRecipients.length} selected)</Label>
                      <Button
                        onClick={handleSelectAll}
                        size="sm"
                        variant="outline"
                      >
                        {selectedRecipients.length === allUsers.length ? 'Deselect All' : 'Select All'}
                      </Button>
                    </div>
                    
                    <div className="border-2 border-gray-200 rounded-xl p-4 max-h-96 overflow-y-auto space-y-2">
                      {allUsers.map((user) => (
                        <div key={user.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                          <Checkbox
                            checked={selectedRecipients.includes(user.email)}
                            onCheckedChange={() => toggleRecipient(user.email)}
                          />
                          <div className="flex-1">
                            <p className="font-semibold">{user.full_name || 'No name'}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                          <Badge className={
                            user.subscription_plan === 'annual' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' :
                            user.subscription_plan === 'quarterly' || user.subscription_plan === 'monthly' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }>
                            {user.subscription_plan || 'free'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleSendBulkEmail}
                    disabled={sendingEmail || !emailSubject || !emailBody || selectedRecipients.length === 0}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-6 text-lg"
                  >
                    {sendingEmail ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                        Sending {selectedRecipients.length} emails...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send to {selectedRecipients.length} User{selectedRecipients.length !== 1 ? 's' : ''}
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="items">
            <Card>
              <CardHeader>
                <CardTitle>All Food Items</CardTitle>
                <CardDescription>View and manage all items across the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allItems.slice(0, 100).map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl">
                      <div className="flex-1">
                        <p className="font-bold text-lg">{item.name}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1 flex-wrap">
                          <span>📦 {item.category}</span>
                          <span>📍 {item.storage_location}</span>
                          <span>📅 Expires: {new Date(item.expiration_date).toLocaleDateString()}</span>
                          <span>👤 {item.created_by}</span>
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => handleDeleteItem(item.id, item.name)}
                        size="sm"
                        variant="destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  {allItems.length > 100 && (
                    <p className="text-center text-gray-500 text-sm">Showing first 100 items of {allItems.length} total</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tickets">
            <Card>
              <CardHeader>
                <CardTitle>Support Tickets</CardTitle>
                <CardDescription>Manage user support requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allTickets.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No support tickets yet</p>
                  ) : (
                    allTickets.map((ticket) => (
                      <div key={ticket.id} className="p-4 border-2 border-gray-200 rounded-xl">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <p className="font-bold text-lg">{ticket.subject}</p>
                            <p className="text-sm text-gray-600 mt-1">{ticket.user_name} ({ticket.user_email})</p>
                          </div>
                          <Badge className={
                            ticket.status === 'open' ? 'bg-red-100 text-red-700' :
                            ticket.status === 'in_progress' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }>
                            {ticket.status}
                          </Badge>
                        </div>
                        <p className="text-gray-700 mt-2">{ticket.description}</p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                          <span>Priority: {ticket.priority}</span>
                          <span>Created: {new Date(ticket.created_date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Delete Account Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User Account?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to permanently delete <strong>{selectedUser?.full_name}</strong>'s account?
                <br /><br />
                This will:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Delete all their food items</li>
                  <li>Delete all their support tickets</li>
                  <li>Remove their account permanently</li>
                </ul>
                <br />
                <strong className="text-red-600">This action CANNOT be undone!</strong>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setSelectedUser(null)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDeleteAccount} className="bg-red-600 hover:bg-red-700">
                Yes, Delete Account
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Reset Account Dialog */}
        <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset User Account?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to reset <strong>{selectedUser?.full_name}</strong>'s account?
                <br /><br />
                This will:
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Delete all their food items</li>
                  <li>Reset subscription to FREE plan</li>
                  <li>Keep their account active</li>
                </ul>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setSelectedUser(null)}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleResetAccount} className="bg-orange-600 hover:bg-orange-700">
                Yes, Reset Account
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Update Subscription Dialog */}
        <Dialog open={showSubscriptionDialog} onOpenChange={setShowSubscriptionDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Update Subscription for {selectedUser?.full_name}</DialogTitle>
              <DialogDescription>
                Change the user's subscription plan
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label>Select Plan</Label>
                <Select value={newSubscriptionPlan} onValueChange={setNewSubscriptionPlan}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">FREE</SelectItem>
                    <SelectItem value="trial">TRIAL</SelectItem>
                    <SelectItem value="monthly">MONTHLY</SelectItem>
                    <SelectItem value="quarterly">QUARTERLY (3 Months)</SelectItem>
                    <SelectItem value="annual">ANNUAL (1 Year)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {
                setShowSubscriptionDialog(false);
                setSelectedUser(null);
                setNewSubscriptionPlan('free');
              }}>
                Cancel
              </Button>
              <Button onClick={handleUpdateSubscription} className="bg-blue-600 hover:bg-blue-700">
                <Crown className="w-4 h-4 mr-2" />
                Update Subscription
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}