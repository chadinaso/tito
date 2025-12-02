import { ReactNode, useState } from 'react';
import { Leaf, Package, ShoppingCart, Users, Settings, LogOut, Menu, X, BarChart3 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

type Props = {
  children: ReactNode;
  currentPage: 'dashboard' | 'products' | 'orders' | 'customers' | 'reports' | 'settings';
  onNavigate: (page: 'dashboard' | 'products' | 'orders' | 'customers' | 'reports' | 'settings') => void;
};

export default function AdminLayout({ children, currentPage, onNavigate }: Props) {
  const { signOut, profile } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard' as const, label: 'الرئيسية', icon: Leaf },
    { id: 'products' as const, label: 'إدارة المنتجات', icon: Package },
    { id: 'orders' as const, label: 'إدارة الطلبات', icon: ShoppingCart },
    { id: 'customers' as const, label: 'إدارة الزبائن', icon: Users },
    { id: 'reports' as const, label: 'تقارير المبيعات', icon: BarChart3 },
    { id: 'settings' as const, label: 'الإعدادات', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="lg:hidden fixed top-0 right-0 left-0 bg-green-800 text-white p-4 z-50 flex items-center justify-between">
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <h1 className="text-xl font-bold">لوحة التحكم</h1>
        <div className="w-6" />
      </div>

      <aside
        className={`fixed top-0 right-0 h-full w-64 bg-green-800 text-white transform transition-transform duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-6">
          <div className="flex flex-col items-center mb-8">
            <img src="/jara.jpg" alt="جارة القمر" className="h-24 w-auto mb-3" />
            <h1 className="text-xl font-bold">لوحة التحكم</h1>
          </div>

          <div className="mb-6">
            <p className="text-green-200 text-sm">مرحباً،</p>
            <p className="font-semibold">{profile?.full_name}</p>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    currentPage === item.id
                      ? 'bg-green-700 text-white'
                      : 'text-green-100 hover:bg-green-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => signOut()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-green-100 hover:bg-green-700 transition mt-8"
          >
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="lg:mr-64 pt-16 lg:pt-0">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
