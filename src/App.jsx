import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import FeaturesPage from './pages/FeaturesPage'
import EndpointManagementPage from './pages/EndpointManagementPage'
import EndpointSecurityPage from './pages/EndpointSecurityPage'
import NetworkAndGatewaysPage from './pages/NetworkAndGatewaysPage'
import IdentityWindowsSignInPage from './pages/IdentityWindowsSignInPage'
import WindowsPage from './pages/WindowsPage'
import AdminConsolePage from './pages/AdminConsolePage'
import IphonePage from './pages/IphonePage'
import AndroidPage from './pages/AndroidPage'
import HowItWorksPage from './pages/HowItWorksPage'
import GetStartedPage from './pages/GetStartedPage'
import HelpCenterPage from './pages/HelpCenterPage'
import AllPlatformsPage from './pages/AllPlatformsPage'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/endpoint-management" element={<EndpointManagementPage />} />
          <Route path="/endpoint-security" element={<EndpointSecurityPage />} />
          <Route path="/network-and-gateways" element={<NetworkAndGatewaysPage />} />
          <Route path="/identity-and-windows-sign-in" element={<IdentityWindowsSignInPage />} />
          <Route path="/windows" element={<WindowsPage />} />
          <Route path="/admin-console" element={<AdminConsolePage />} />
          <Route path="/iphone" element={<IphonePage />} />
          <Route path="/android" element={<AndroidPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="/help-center" element={<HelpCenterPage />} />
          <Route path="/all-platforms" element={<AllPlatformsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
