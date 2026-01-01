import { Card } from '@/components/common/Card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { User, Bell, Lock, Palette, HelpCircle, LogOut } from 'lucide-react';

interface SettingsProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Settings({ theme, onToggleTheme }: SettingsProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>

      {/* Account Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">Account</h2>
        </div>
        <div className="space-y-4">
          <Button variant="ghost" className="w-full justify-start">
            Edit Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            Change Password
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            Connected Accounts
          </Button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">Notifications</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="push-notifications">Push Notifications</Label>
            <Switch id="push-notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications">Email Notifications</Label>
            <Switch id="email-notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="message-notifications">Message Notifications</Label>
            <Switch id="message-notifications" defaultChecked />
          </div>
        </div>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Lock className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">Privacy</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="private-account">Private Account</Label>
            <Switch id="private-account" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="show-online">Show Online Status</Label>
            <Switch id="show-online" defaultChecked />
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Palette className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">Appearance</h2>
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="dark-mode">Dark Mode</Label>
          <Switch
            id="dark-mode"
            checked={theme === 'dark'}
            onCheckedChange={onToggleTheme}
          />
        </div>
      </Card>

      {/* Help & Support */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <HelpCircle className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">Help & Support</h2>
        </div>
        <div className="space-y-4">
          <Button variant="ghost" className="w-full justify-start">
            Help Center
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            Report a Problem
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            Terms of Service
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            Privacy Policy
          </Button>
        </div>
      </Card>

      {/* Logout */}
      <Card>
        <Button variant="destructive" className="w-full">
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </Card>
    </div>
  );
}
