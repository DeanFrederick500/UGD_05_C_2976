'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Game1 from '../../components/Game1';

export default function HomePage() {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);
    const [checked, setChecked] = useState(false); // memastikan cek login sudah dilakukan

    useEffect(() => {
        const isLogin = localStorage.getItem('isLogin');
        if (!isLogin) {
            // kalau belum login, redirect ke halaman not-authorized
            router.replace('/auth/not-authorized');
        } else {
            setAuthorized(true); // kalau sudah login, render konten
        }
        setChecked(true);
    }, [router]);

    if (!checked) {
        // jangan render konten sebelum cek login
        return null;
    }

    if (!authorized) {
        // user tidak login, sudah di-redirect
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen min-w-screen">
            <h1 className="text-4xl font-bold mb-4 text-white">
                Selamat Datang!
            </h1>
            <Game1 />
        </div>
    );
}