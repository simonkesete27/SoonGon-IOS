import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Download, CheckCircle, Apple, FileCode, Book } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export default function IOSSetup() {
  const [copiedFile, setCopiedFile] = useState(null);

  const copyToClipboard = (content, fileName) => {
    navigator.clipboard.writeText(content);
    setCopiedFile(fileName);
    toast.success(`${fileName} copied to clipboard!`);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  const downloadFile = (content, fileName) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`${fileName} downloaded!`);
  };

  const infoPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>CFBundleDevelopmentRegion</key>
	<string>en</string>
	<key>CFBundleDisplayName</key>
	<string>SoonGon</string>
	<key>CFBundleExecutable</key>
	<string>$(EXECUTABLE_NAME)</string>
	<key>CFBundleIdentifier</key>
	<string>com.soongon.app</string>
	<key>CFBundleInfoDictionaryVersion</key>
	<string>6.0</string>
	<key>CFBundleName</key>
	<string>$(PRODUCT_NAME)</string>
	<key>CFBundlePackageType</key>
	<string>APPL</string>
	<key>CFBundleShortVersionString</key>
	<string>1.0.0</string>
	<key>CFBundleVersion</key>
	<string>1</string>
	<key>LSRequiresIPhoneOS</key>
	<true/>
	<key>UILaunchStoryboardName</key>
	<string>LaunchScreen</string>
	<key>UIMainStoryboardFile</key>
	<string>Main</string>
	<key>UIRequiredDeviceCapabilities</key>
	<array>
		<string>armv7</string>
	</array>
	<key>UISupportedInterfaceOrientations</key>
	<array>
		<string>UIInterfaceOrientationPortrait</string>
		<string>UIInterfaceOrientationLandscapeLeft</string>
		<string>UIInterfaceOrientationLandscapeRight</string>
	</array>
	<key>UISupportedInterfaceOrientations~ipad</key>
	<array>
		<string>UIInterfaceOrientationPortrait</string>
		<string>UIInterfaceOrientationPortraitUpsideDown</string>
		<string>UIInterfaceOrientationLandscapeLeft</string>
		<string>UIInterfaceOrientationLandscapeRight</string>
	</array>
	<key>UIViewControllerBasedStatusBarAppearance</key>
	<true/>
	<key>NSCameraUsageDescription</key>
	<string>SoonGon needs camera access to scan food items and expiration dates</string>
	<key>NSPhotoLibraryUsageDescription</key>
	<string>SoonGon needs photo library access to upload food pictures</string>
	<key>NSPhotoLibraryAddUsageDescription</key>
	<string>SoonGon needs permission to save photos</string>
	<key>UIBackgroundModes</key>
	<array>
		<string>remote-notification</string>
	</array>
	<key>ITSAppUsesNonExemptEncryption</key>
	<false/>
</dict>
</plist>`;

  const capacitorConfig = `{
  "appId": "com.soongon.app",
  "appName": "SoonGon",
  "webDir": "dist",
  "bundledWebRuntime": false,
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 500,
      "launchAutoHide": true,
      "backgroundColor": "#10B981",
      "showSpinner": false,
      "splashFullScreen": true
    },
    "PushNotifications": {
      "presentationOptions": ["badge", "sound", "alert"]
    },
    "Camera": {
      "quality": 90,
      "allowEditing": false,
      "resultType": "uri"
    }
  }
}`;

  const entitlements = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>aps-environment</key>
	<string>production</string>
	<key>com.apple.developer.in-app-purchase</key>
	<true/>
</dict>
</plist>`;

  const packageJson = `{
  "name": "soongon-ios",
  "version": "1.0.0",
  "scripts": {
    "build": "npm run build",
    "sync": "npx cap sync ios",
    "open": "npx cap open ios"
  },
  "dependencies": {
    "@capacitor/core": "^5.0.0",
    "@capacitor/ios": "^5.0.0",
    "@capacitor/camera": "^5.0.0",
    "@capacitor/push-notifications": "^5.0.0"
  }
}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Apple className="w-10 h-10 text-slate-800" />
            <h1 className="text-4xl font-bold text-slate-900">iOS Setup Guide</h1>
          </div>
          <p className="text-slate-600 text-lg">Everything you need to deploy SoonGon to the App Store</p>
        </div>

        <Tabs defaultValue="quick-start" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="quick-start" className="gap-2">
              <Book className="w-4 h-4" />
              Quick Start
            </TabsTrigger>
            <TabsTrigger value="files" className="gap-2">
              <FileCode className="w-4 h-4" />
              Config Files
            </TabsTrigger>
            <TabsTrigger value="deployment" className="gap-2">
              <Download className="w-4 h-4" />
              Deployment
            </TabsTrigger>
          </TabsList>

          {/* QUICK START TAB */}
          <TabsContent value="quick-start">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Apple className="w-6 h-6" />
                  Step-by-Step Setup Instructions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">📋 Prerequisites</h3>
                  <ul className="space-y-1 text-yellow-800 text-sm">
                    <li>• Mac computer with macOS</li>
                    <li>• Xcode 14+ (from Mac App Store)</li>
                    <li>• Apple Developer Account ($99/year)</li>
                    <li>• Node.js & npm installed</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Step 1: Install Capacitor</h3>
                    <pre className="bg-slate-900 text-slate-100 p-3 rounded text-sm overflow-x-auto">
npm install @capacitor/core @capacitor/cli @capacitor/ios{'\n'}
npx cap init "SoonGon" "com.soongon.app"
                    </pre>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Step 2: Build Web App</h3>
                    <pre className="bg-slate-900 text-slate-100 p-3 rounded text-sm overflow-x-auto">
npm run build
                    </pre>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Step 3: Add iOS Platform</h3>
                    <pre className="bg-slate-900 text-slate-100 p-3 rounded text-sm overflow-x-auto">
npx cap add ios{'\n'}
npx cap sync ios
                    </pre>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Step 4: Open in Xcode</h3>
                    <pre className="bg-slate-900 text-slate-100 p-3 rounded text-sm overflow-x-auto">
npx cap open ios
                    </pre>
                    <p className="text-sm text-slate-600 mt-2">
                      This will open your project in Xcode automatically
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Step 5: Configure Xcode</h3>
                    <ul className="text-sm text-slate-700 space-y-2">
                      <li>✓ Select your Apple Developer Team</li>
                      <li>✓ Change Bundle ID to unique: com.yourname.soongon</li>
                      <li>✓ Add app icons (use all tabs)</li>
                      <li>✓ Enable Push Notifications capability</li>
                      <li>✓ Enable In-App Purchase capability</li>
                    </ul>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Step 6: Archive & Upload</h3>
                    <ul className="text-sm text-slate-700 space-y-2">
                      <li>1. Select "Any iOS Device" as target</li>
                      <li>2. Menu → Product → Archive</li>
                      <li>3. Click "Distribute App"</li>
                      <li>4. Select "App Store Connect"</li>
                      <li>5. Upload and wait for processing</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 mb-2">✅ Next Steps</h3>
                  <p className="text-green-800 text-sm">
                    After upload, go to App Store Connect → TestFlight to test your app, 
                    then submit for App Store review!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CONFIG FILES TAB */}
          <TabsContent value="files">
            <div className="space-y-4">
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Info.plist</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">
                      iOS app configuration & permissions
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(infoPlist, "Info.plist")}
                    >
                      {copiedFile === "Info.plist" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => downloadFile(infoPlist, "Info.plist")}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto max-h-96">
                    {infoPlist}
                  </pre>
                  <p className="text-sm text-slate-600 mt-2">
                    📍 Save to: <code className="bg-slate-100 px-2 py-1 rounded">ios/App/App/Info.plist</code>
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>capacitor.config.json</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">
                      Capacitor configuration
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(capacitorConfig, "capacitor.config.json")}
                    >
                      {copiedFile === "capacitor.config.json" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => downloadFile(capacitorConfig, "capacitor.config.json")}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                    {capacitorConfig}
                  </pre>
                  <p className="text-sm text-slate-600 mt-2">
                    📍 Save to: <code className="bg-slate-100 px-2 py-1 rounded">capacitor.config.json</code> (project root)
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>App.entitlements</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">
                      iOS capabilities & entitlements
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(entitlements, "App.entitlements")}
                    >
                      {copiedFile === "App.entitlements" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => downloadFile(entitlements, "App.entitlements")}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                    {entitlements}
                  </pre>
                  <p className="text-sm text-slate-600 mt-2">
                    📍 Save to: <code className="bg-slate-100 px-2 py-1 rounded">ios/App/App/App.entitlements</code>
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>package.json</CardTitle>
                    <p className="text-sm text-slate-600 mt-1">
                      iOS dependencies
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(packageJson, "package.json")}
                    >
                      {copiedFile === "package.json" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => downloadFile(packageJson, "package.json")}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs overflow-x-auto">
                    {packageJson}
                  </pre>
                  <p className="text-sm text-slate-600 mt-2">
                    📍 Merge with existing package.json or create new for iOS
                  </p>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          {/* DEPLOYMENT TAB */}
          <TabsContent value="deployment">
            <Card>
              <CardHeader>
                <CardTitle>App Store Deployment Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-3">📱 App Store Connect Setup</h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Create app in App Store Connect (appstoreconnect.apple.com)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Bundle ID: com.soongon.app (must be unique!)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>App Name: SoonGon</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>Primary Language: English</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-3">💎 In-App Purchases</h3>
                    <div className="space-y-3 text-sm text-slate-700">
                      <div>
                        <p className="font-medium">Free Trial (7 days)</p>
                        <p className="text-slate-600">Product ID: com.soongon.trial</p>
                      </div>
                      <div>
                        <p className="font-medium">Monthly - $9.99</p>
                        <p className="text-slate-600">Product ID: com.soongon.monthly</p>
                      </div>
                      <div>
                        <p className="font-medium">Quarterly - $30.00</p>
                        <p className="text-slate-600">Product ID: com.soongon.quarterly</p>
                      </div>
                      <div>
                        <p className="font-medium">Annual - $110.00</p>
                        <p className="text-slate-600">Product ID: com.soongon.annual</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-3">📸 Required Assets</h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li>• App Icon: 1024x1024px (no alpha channel)</li>
                      <li>• Screenshots: 6.5" (1290x2796) & 5.5" (1242x2208)</li>
                      <li>• Privacy Policy URL: https://soongon.app/privacy</li>
                      <li>• Support URL: https://soongon.app/support</li>
                      <li>• App Description (4000 chars max)</li>
                      <li>• Keywords (100 chars max)</li>
                    </ul>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-3">🔔 Push Notifications Setup</h3>
                    <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
                      <li>Go to developer.apple.com</li>
                      <li>Certificates, Identifiers & Profiles → Keys</li>
                      <li>Create new key, enable APNs</li>
                      <li>Download .p8 file</li>
                      <li>Save Key ID and Team ID</li>
                      <li>Configure in your backend</li>
                    </ol>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">⏱️ Review Timeline</h3>
                    <ul className="space-y-1 text-blue-800 text-sm">
                      <li>• Initial Review: 1-3 days</li>
                      <li>• Updates: 1-2 days</li>
                      <li>• TestFlight: Instant (no review needed)</li>
                    </ul>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-semibold text-red-900 mb-2">⚠️ Common Rejection Reasons</h3>
                    <ul className="space-y-1 text-red-800 text-sm">
                      <li>• Missing or invalid privacy policy</li>
                      <li>• App crashes on launch</li>
                      <li>• Incomplete IAP configuration</li>
                      <li>• Misleading screenshots</li>
                      <li>• Missing required metadata</li>
                    </ul>
                  </div>

                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6 text-center">
                  <h3 className="text-2xl font-bold text-green-900 mb-2">🎉 You're Ready!</h3>
                  <p className="text-green-800">
                    Follow these steps and you'll have SoonGon on the App Store soon!
                  </p>
                  <p className="text-sm text-green-700 mt-2">
                    Need help? Email soongonhelp@gmail.com
                  </p>
                </div>

              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}