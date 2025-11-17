import { useState } from 'react';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Dashboard } from './components/Dashboard';
import { SparepartList } from './components/SparepartList';
import { MaintenanceList } from './components/MaintenanceList';
import { DriverList } from './components/DriverList';
import { MekanikList } from './components/MekanikList';
import { JobOrderList } from './components/JobOrderList';
import { AssetList } from './components/AssetList';
import { InvoiceList } from './components/InvoiceList';
import { SupplierList } from './components/SupplierList';
import { 
  Wrench, 
  Package, 
  ClipboardList, 
  User, 
  Truck, 
  FileText, 
  Store,
  LayoutDashboard,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Avatar, AvatarFallback } from './components/ui/avatar';

export interface User {
  id: string;
  name: string;
  email: string;
}

type ViewType = 
  | 'dashboard' 
  | 'sparepart' 
  | 'maintenance' 
  | 'driver' 
  | 'mekanik'
  | 'joborder'
  | 'asset'
  | 'invoice'
  | 'supplier';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showSignup, setShowSignup] = useState(false);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true); // Default to open on desktop

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    // Clear session token from localStorage
    localStorage.removeItem('access_token');
    setCurrentUser(null);
    setShowSignup(false);
  };

  if (!currentUser) {
    if (showSignup) {
      return <Signup onSignup={handleLogin} onBackToLogin={() => setShowSignup(false)} />;
    }
    return <Login onLogin={handleLogin} onShowSignup={() => setShowSignup(true)} />;
  }

  const menuItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'sparepart' as ViewType, label: 'Spare Parts', icon: Package },
    { id: 'maintenance' as ViewType, label: 'Maintenance', icon: Wrench },
    { id: 'driver' as ViewType, label: 'Drivers', icon: User },
    { id: 'mekanik' as ViewType, label: 'Mechanics', icon: User },
    { id: 'joborder' as ViewType, label: 'Job Orders', icon: ClipboardList },
    { id: 'asset' as ViewType, label: 'Assets', icon: Truck },
    { id: 'invoice' as ViewType, label: 'Invoices', icon: FileText },
    { id: 'supplier' as ViewType, label: 'Suppliers', icon: Store },
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const currentMenuItem = menuItems.find(item => item.id === currentView);

  return (
    <div className="min-h-screen bg-[#FAF8F1]">
      {/* Simple Header */}
      <header className="bg-white border-b border-[#34656D]/20 sticky top-0 z-30 shadow-sm">
        <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Left: Menu + Title */}
            <div className="flex items-center gap-2 sm:gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="h-10 w-10 sm:h-12 sm:w-12 p-0 border-[#34656D]/30 hover:bg-[#34656D]/10"
              >
                {sidebarOpen ? <X size={20} className="text-[#34656D] sm:w-6 sm:h-6" /> : <Menu size={20} className="text-[#34656D] sm:w-6 sm:h-6" />}
              </Button>
              
              {/* Animated Logo */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#FAEAB1] rounded-xl sm:rounded-2xl blur opacity-60 group-hover:opacity-80 transition duration-300 animate-pulse"></div>
                  <div className="relative bg-[#34656D] p-2 sm:p-3 rounded-xl sm:rounded-2xl transform transition duration-300 group-hover:scale-105">
                    <Wrench className="text-[#FAEAB1]" size={20} />
                  </div>
                </div>
                <div>
                  <h1 className="text-base sm:text-xl lg:text-2xl text-[#334443]">Maintenance System</h1>
                  <p className="text-xs sm:text-sm text-[#34656D] hidden sm:block">Asset Management</p>
                </div>
              </div>
            </div>

            {/* Right: User Info + Logout */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden md:flex items-center gap-2 sm:gap-3 bg-[#FAF8F1] px-3 sm:px-4 py-2 rounded-xl border border-[#34656D]/10">
                <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-[#FAEAB1]">
                  <AvatarFallback className="bg-[#34656D] text-[#FAF8F1] text-sm sm:text-base">
                    {getInitials(currentUser.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-xs sm:text-sm text-[#334443]">{currentUser.name}</p>
                  <p className="text-xs text-[#34656D]">{currentUser.email}</p>
                </div>
              </div>
              <Button 
                variant="outline"
                size="lg"
                onClick={handleLogout}
                className="h-10 sm:h-12 px-3 sm:px-4 border-[#34656D]/30 text-[#334443] hover:bg-red-50 hover:text-red-600 hover:border-red-300"
              >
                <LogOut size={18} className="sm:w-5 sm:h-5" />
                <span className="hidden sm:inline ml-2">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex relative">
        {/* Sidebar Overlay for Mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-[#334443]/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Sidebar Navigation - Simplified */}
        <aside 
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:-translate-x-full'
          } fixed lg:sticky top-[57px] sm:top-[73px] left-0 w-72 sm:w-80 bg-white border-r border-[#34656D]/20 h-[calc(100vh-57px)] sm:h-[calc(100vh-73px)] transition-transform duration-300 z-20 overflow-y-auto`}
        >
          <nav className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    // Don't close sidebar on desktop when clicking menu item
                    if (window.innerWidth < 1024) {
                      setSidebarOpen(false);
                    }
                  }}
                  className={`w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 rounded-xl transition-all duration-200 text-left group ${
                    isActive
                      ? 'bg-[#34656D] text-[#FAF8F1] shadow-lg transform scale-105'
                      : 'text-[#334443] hover:bg-[#FAEAB1]/30'
                  }`}
                >
                  <div className={`p-1.5 sm:p-2 rounded-lg ${
                    isActive 
                      ? 'bg-[#FAEAB1]/30' 
                      : 'bg-[#FAF8F1] group-hover:bg-[#FAEAB1]/50'
                  }`}>
                    <Icon size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-base sm:text-lg">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-[#FAEAB1] animate-pulse"></div>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          {/* Page Title Bar */}
          <div className="bg-[#34656D] text-[#FAF8F1] py-4 sm:py-6 px-4 sm:px-6 shadow-lg">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-2 sm:gap-3">
                {currentMenuItem && (
                  <>
                    <div className="bg-[#FAEAB1]/20 backdrop-blur-sm p-2 sm:p-3 rounded-xl">
                      <currentMenuItem.icon size={22} className="sm:w-7 sm:h-7" />
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl lg:text-3xl">{currentMenuItem.label}</h2>
                      <p className="text-[#FAF8F1]/80 text-xs sm:text-sm lg:text-base">Manage your {currentMenuItem.label.toLowerCase()}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-3 sm:p-4 lg:p-6">
            <div className="max-w-7xl mx-auto">
              {currentView === 'dashboard' && <Dashboard />}
              {currentView === 'sparepart' && <SparepartList />}
              {currentView === 'maintenance' && <MaintenanceList />}
              {currentView === 'driver' && <DriverList />}
              {currentView === 'mekanik' && <MekanikList />}
              {currentView === 'joborder' && <JobOrderList />}
              {currentView === 'asset' && <AssetList />}
              {currentView === 'invoice' && <InvoiceList />}
              {currentView === 'supplier' && <SupplierList />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;