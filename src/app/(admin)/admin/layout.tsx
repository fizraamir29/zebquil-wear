import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import jwt from 'jsonwebtoken';
import AdminShell from './AdminShell';

const ADMIN_SECRET = process.env.ADMIN_JWT_SECRET || 'zebquil-admin-ultra-secret-2026';

function verifyAdminToken(token: string): boolean {
  try {
    const decoded: any = jwt.verify(token, ADMIN_SECRET);
    return decoded?.role === 'admin';
  } catch {
    return false;
  }
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const token = cookieStore.get('zebquil_admin_token')?.value;

  if (!token || !verifyAdminToken(token)) {
    redirect('/admin/login');
  }

  return <AdminShell>{children}</AdminShell>;
}
