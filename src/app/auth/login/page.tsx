'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { FiRefreshCw, FiEye, FiEyeOff } from 'react-icons/fi'; // ikon refresh + mata

const REGISTERED_EMAIL = '2976@gmail.com';
const REGISTERED_PASSWORD = '241712976';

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
  const [showPassword, setShowPassword] = useState(false); // untuk tombol mata
  const [captchaInput, setCaptchaInput] = useState('');
  const [captcha, setCaptcha] = useState(''); // init kosong dulu

  const [errorEmail, setErrorEmail] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [errorCaptcha, setErrorCaptcha] = useState('');

  const [loginAttempts, setLoginAttempts] = useState(3);

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput('');
  };

  const handleReset = () => {
    setLoginAttempts(3);
    toast.info('Kesempatan direset!', { position: 'top-right' });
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
    } else if (email !== REGISTERED_EMAIL) {
      setErrorEmail('Email tidak terdaftar');
      isError = true;
    }

    if (!password) {
      setErrorPassword('Password tidak boleh kosong');
      isError = true;
    } else if (password !== REGISTERED_PASSWORD) {
      setErrorPassword('Password salah');
      isError = true;
    }


    if (!captchaInput) {
      setErrorCaptcha('Captcha tidak boleh kosong');
      isError = true;
    } else if (captchaInput.toLowerCase() !== captcha.toLowerCase()) {
      setErrorCaptcha('Captcha salah');
      isError = true;
    }

    if (isError) {
      const newAttempt = Math.max(loginAttempts - 1, 0);
      setLoginAttempts(newAttempt);

      if (newAttempt === 0) {
        toast.error('Kesempatan login habis!', { position: 'top-right' });
      } else {
        toast.error(`Login gagal! Sisa kesempatan: ${newAttempt}`, { position: 'top-right' });
      }

      return;
    }


    localStorage.setItem('isLogin', 'true');
    toast.success('Login berhasil!', { position: 'top-right' });
    router.push('/home');
  };

  return (
    <AuthFormWrapper title="Login">
      <form onSubmit={handleSubmit} className="space-y-5 w-full">

        <div>
          <input
            placeholder="Masukkan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorEmail && <p className="text-red-500 text-sm">{errorEmail}</p>}
        </div>

        <div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-2 rounded pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errorPassword && <p className="text-red-500 text-sm">{errorPassword}</p>}
        </div>

        {/* CAPTCHA */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-bold bg-gray-100 px-3 py-1.5 rounded">
              {captcha || '---'}
            </span>
            <button type="button" onClick={refreshCaptcha} className="text-blue-600 hover:text-blue-800">
              <FiRefreshCw />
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