'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';

const VALID_EMAIL = '2976@gmail.com';
const VALID_PASSWORD = '241712976';

function generateCaptcha(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let captcha = '';
  for (let i = 0; i < length; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
}

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');

  const [captcha, setCaptcha] = useState(generateCaptcha());

  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [errorCaptcha, setErrorCaptcha] = useState('');

  const [loginAttempts, setLoginAttempts] = useState(3);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setErrorEmail('');
    setErrorPassword('');
    setErrorCaptcha('');

    let isError = false;

    if (!email) {
      setErrorEmail('Email tidak boleh kosong');
      isError = true;
    }

    if (!password) {
      setErrorPassword('Password tidak boleh kosong');
      isError = true;
    }

    if (!captchaInput) {
      setErrorCaptcha('Captcha tidak boleh kosong');
      isError = true;
    } else if (captchaInput.toLowerCase() !== captcha.toLowerCase()) {
      setErrorCaptcha('Captcha salah');
      isError = true;
    }

    if (isError) return;

    if (email !== VALID_EMAIL || password !== VALID_PASSWORD) {
      const newAttempt = Math.max(loginAttempts - 1, 0);
      setLoginAttempts(newAttempt);

      if (newAttempt === 0) {
        toast.error('Kesempatan login habis!', { position: 'top-right' });
      } else {
        toast.error(`Login Gagal! Sisa kesempatan: ${newAttempt}`, { position: 'top-right' });
      }

      return;
    }

    // LOGIN BERHASIL
    localStorage.setItem('isLogin', 'true');
    toast.success('Login Berhasil!', { position: 'top-right' });
    router.push('/home');
  };

  const handleReset = () => {
    setLoginAttempts(3);
    toast.info('Kesempatan direset!', { position: 'top-right' });
  };

  return (
    <AuthFormWrapper title="Login">
      <form onSubmit={handleSubmit} className="space-y-5 w-full">


        <div>
          <input
            placeholder="Masukan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorEmail && <p className="text-red-500 text-sm">{errorEmail}</p>}
        </div>

  
        <div>
          <input
            type="password"
            placeholder="Masukan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorPassword && <p className="text-red-500 text-sm">{errorPassword}</p>}
        </div>

        {/* CAPTCHA */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-bold bg-gray-100 px-3 py-1.5 rounded">
              {captcha}
            </span>
            <button
              type="button"
              onClick={refreshCaptcha}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Refresh
            </button>
          </div>
          <input
            placeholder="Masukkan captcha"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorCaptcha && <p className="text-red-500 text-sm">{errorCaptcha}</p>}
        </div>

        <p>Sisa kesempatan: {loginAttempts}</p>


        <button
          type="submit"
          disabled={loginAttempts === 0}
          className={`w-full p-2 rounded text-white ${
            loginAttempts === 0 ? 'bg-gray-400' : 'bg-blue-600'
          }`}
        >
          Sign In
        </button>


        <button
          type="button"
          onClick={handleReset}
          disabled={loginAttempts !== 0}
          className={`w-full p-2 rounded text-white ${
            loginAttempts === 0 ? 'bg-green-600' : 'bg-gray-400'
          }`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="text-center text-sm">
          Tidak punya akun? <Link href="/auth/register">Daftar</Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
}