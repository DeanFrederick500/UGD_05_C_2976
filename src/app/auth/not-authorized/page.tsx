'use client';

import Link from 'next/link';
import AuthFormWrapper from '../../../components/AuthFormWrapper';

export default function NotAuthorizedPage() {
  return (
    <AuthFormWrapper title="Akses Ditolak">
      <div className="text-center space-y-4">
        <p className="text-red-600 font-bold text-lg">
          Anda belum login atau tidak memiliki izin untuk mengakses halaman ini.
        </p>
        <Link href="/auth/login">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Kembali ke Login
          </button>
        </Link>
      </div>
    </AuthFormWrapper>
  );
}