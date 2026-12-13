import { auth } from '@/lib/auth';
import Link from 'next/link';
import { LayoutDashboard, Package, ShoppingBag, LogOut } from 'lucide-react';
import { signOut } from '@/lib/auth';
import AdminAuthGate from './AdminAuthGate';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let session = null;
  try {
    session = await auth();
  } catch (err: any) {
    if (err?.digest) throw err;
    console.error('Admin session verification error:', err);
  }

  if (!session?.user || (session.user as any).role !== 'admin') {
    return <AdminAuthGate />;
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/products', label: 'Products', icon: Package },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-[#F9F5EE] flex flex-col md:flex-row">
      {/* Sidebar (desktop fixed, mobile compact top bar) */}
      <aside className="w-full md:w-64 bg-[#1C1008] flex flex-col md:fixed md:h-full z-30">
        <div className="p-4 sm:p-6 border-b border-[#C9A96E]/20 flex items-center justify-between md:block">
          <div>
            <Link href="/" className="font-display text-xl sm:text-2xl text-[#F9F5EE]">One Last Cookie</Link>
            <p className="text-[#8B7355] text-[10px] sm:text-xs mt-0.5 md:mt-1 tracking-widest uppercase">Admin Panel</p>
          </div>
          <form
            className="md:hidden"
            action={async () => {
              'use server';
              await signOut({ redirectTo: '/' });
            }}
          >
            <button
              type="submit"
              className="flex items-center gap-1.5 px-3 py-1.5 text-[#8B7355] hover:text-red-400 border border-[#C9A96E]/20 rounded text-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </form>
        </div>

        <nav className="flex md:flex-col p-2 sm:p-4 gap-1 overflow-x-auto">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 md:gap-3 px-3 sm:px-4 py-2.5 md:py-3 text-[#8B7355] hover:text-[#F9F5EE] hover:bg-[#C9A96E]/10 rounded-sm transition-colors text-xs sm:text-sm tracking-wide group whitespace-nowrap"
            >
              <Icon className="w-4 h-4 group-hover:text-[#C9A96E] transition-colors shrink-0" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block p-4 border-t border-[#C9A96E]/20 mt-auto">
          <div className="px-4 py-2 mb-2">
            <p className="text-xs text-[#8B7355]">{session.user.name}</p>
            <p className="text-xs text-[#8B7355]/60">{session.user.email}</p>
          </div>
          <form action={async () => {
            'use server';
            await signOut({ redirectTo: '/' });
          }}>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 text-[#8B7355] hover:text-red-400 transition-colors text-sm w-full"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main content */}
      <main className="md:ml-64 flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
