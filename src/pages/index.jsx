import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import Settings from "./Settings";

import Welcome from "./Welcome";

import Pricing from "./Pricing";

import AddItem from "./AddItem";

import PaymentSuccess from "./PaymentSuccess";

import PaymentCancel from "./PaymentCancel";

import UserSetup from "./UserSetup";

import PrivacyPolicy from "./PrivacyPolicy";

import TermsOfService from "./TermsOfService";

import RefundPolicy from "./RefundPolicy";

import Support from "./Support";

import Help from "./Help";

import PermissionsSetup from "./PermissionsSetup";

import SubscriptionManagement from "./SubscriptionManagement";

import AdminPanel from "./AdminPanel";

import IOSSetup from "./IOSSetup";

import SupportCenter from "./SupportCenter";

import PublicHelpCenter from "./PublicHelpCenter";

import Auth from "./Auth";

import ResetPassword from "./ResetPassword";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Dashboard: Dashboard,
    
    Settings: Settings,
    
    Welcome: Welcome,
    
    Pricing: Pricing,
    
    AddItem: AddItem,
    
    PaymentSuccess: PaymentSuccess,
    
    PaymentCancel: PaymentCancel,
    
    UserSetup: UserSetup,
    
    PrivacyPolicy: PrivacyPolicy,
    
    TermsOfService: TermsOfService,
    
    RefundPolicy: RefundPolicy,
    
    Support: Support,
    
    Help: Help,
    
    PermissionsSetup: PermissionsSetup,
    
    SubscriptionManagement: SubscriptionManagement,
    
    AdminPanel: AdminPanel,
    
    IOSSetup: IOSSetup,
    
    SupportCenter: SupportCenter,
    
    PublicHelpCenter: PublicHelpCenter,
    
    Auth: Auth,
    
    ResetPassword: ResetPassword,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Dashboard />} />
                
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Settings" element={<Settings />} />
                
                <Route path="/Welcome" element={<Welcome />} />
                
                <Route path="/Pricing" element={<Pricing />} />
                
                <Route path="/AddItem" element={<AddItem />} />
                
                <Route path="/PaymentSuccess" element={<PaymentSuccess />} />
                
                <Route path="/PaymentCancel" element={<PaymentCancel />} />
                
                <Route path="/UserSetup" element={<UserSetup />} />
                
                <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
                
                <Route path="/TermsOfService" element={<TermsOfService />} />
                
                <Route path="/RefundPolicy" element={<RefundPolicy />} />
                
                <Route path="/Support" element={<Support />} />
                
                <Route path="/Help" element={<Help />} />
                
                <Route path="/PermissionsSetup" element={<PermissionsSetup />} />
                
                <Route path="/SubscriptionManagement" element={<SubscriptionManagement />} />
                
                <Route path="/AdminPanel" element={<AdminPanel />} />
                
                <Route path="/IOSSetup" element={<IOSSetup />} />
                
                <Route path="/SupportCenter" element={<SupportCenter />} />
                
                <Route path="/PublicHelpCenter" element={<PublicHelpCenter />} />
                
                <Route path="/Auth" element={<Auth />} />
                
                <Route path="/ResetPassword" element={<ResetPassword />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}