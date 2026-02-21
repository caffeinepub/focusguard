import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, Database, Eye } from 'lucide-react';

export default function PrivacyNotice() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Shield className="h-6 w-6 text-primary" />
            Privacy Notice
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Your privacy is our top priority
          </p>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            Data Storage
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            All your data is stored securely in the Internet Computer blockchain canister. Your screen time data, app limits, and focus sessions remain private and are never shared with third parties.
          </p>
          <p>
            The Internet Computer provides a decentralized, secure environment where your data is protected by blockchain technology.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            No Third-Party Sharing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            We do not share, sell, or transfer your data to any third parties. Your information stays within the FocusGuard application and the Internet Computer network.
          </p>
          <p>
            No advertising networks, analytics services, or data brokers have access to your information.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            No Tracking or Analytics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            FocusGuard does not use any tracking pixels, cookies, or analytics services to monitor your behavior.
          </p>
          <p>
            We don't collect any personal information beyond what's necessary for the app to function (your screen time data and preferences).
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Rights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>You have complete control over your data:</p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Your data is stored in your personal canister space</li>
            <li>You can clear your data at any time</li>
            <li>No one else can access your information</li>
            <li>Your usage patterns remain completely private</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Open Source & Transparent</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            FocusGuard is built on the Internet Computer blockchain, providing transparency and security. The code is verifiable and runs in a decentralized environment.
          </p>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
