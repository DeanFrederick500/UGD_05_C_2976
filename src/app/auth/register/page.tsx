'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '../../../components/AuthFormWrapper';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { FiRefreshCw, FiEye, FiEyeOff } from 'react-icons/fi';

function generateCaptcha(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let captcha = '';
  for (let i = 0; i < length; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return captcha;
}

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // untuk konfirmasi password
  const [strength, setStrength] = useState(0);

  const [errorUsername, setErrorUsername] = useState('');
  const [errorEmail, setErrorEmail] = useState('');
  const [errorPhone, setErrorPhone] = useState('');
  const [errorPassword, setErrorPassword] = useState('');
  const [errorConfirm, setErrorConfirm] = useState('');
  const [errorCaptcha, setErrorCaptcha] = useState('');

  // Hitung kekuatan password
  useEffect(() => {
    let value = 0;
    if (password.length >= 8) value += 25;
    if (/[A-Z]/.test(password)) value += 25;
    if (/[0-9]/.test(password)) value += 25;
    if (/[^A-Za-z0-9]/.test(password)) value += 25;
    setStrength(value);
  }, [password]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    setErrorUsername('');
    setErrorEmail('');
    setErrorPhone('');
    setErrorPassword('');
    setErrorConfirm('');
    setErrorCaptcha('');

    let isError = false;

    if (!username) { setErrorUsername('Username tidak boleh kosong'); isError = true; }
    else if (username.length < 3 || username.length > 8) { setErrorUsername('Username harus 3-8 karakter'); isError = true; }

    if (!email) { setErrorEmail('Email tidak boleh kosong'); isError = true; }
    else if (!email.includes('@') || !email.match(/\.(com|net|co)$/)) { setErrorEmail('Format email tidak valid'); isError = true; }

    if (!phone) { setErrorPhone('Nomor tidak boleh kosong'); isError = true; }
    else if (!/^\d+$/.test(phone)) { setErrorPhone('Harus angka'); isError = true; }
    else if (phone.length < 10) { setErrorPhone('Minimal 10 digit'); isError = true; }

    if (!password) { setErrorPassword('Password tidak boleh kosong'); isError = true; }
    else if (password.length < 8) { setErrorPassword('Minimal 8 karakter'); isError = true; }

    if (!confirmPassword) { setErrorConfirm('Konfirmasi password tidak boleh kosong'); isError = true; }
    else if (confirmPassword !== password) { setErrorConfirm('Password tidak sama'); isError = true; }

    if (!captchaInput) { setErrorCaptcha('Captcha tidak boleh kosong'); isError = true; }
    else if (captchaInput.toLowerCase() !== captcha.toLowerCase()) { setErrorCaptcha('Captcha salah'); isError = true; }

    if (isError) {
      toast.error('Register gagal!', { position: 'top-right' });
      return;
    }

    const userData = { username, email, phone, password };
    localStorage.setItem('user', JSON.stringify(userData));

    toast.success('Register berhasil!', { position: 'top-right' });
    router.push('/auth/login');
  };

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput('');
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleRegister} className="space-y-4">

  
        <div>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorUsername && <p className="text-red-500 text-sm">{errorUsername}</p>}
        </div>

      
        <div>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorEmail && <p className="text-red-500 text-sm">{errorEmail}</p>}
        </div>

        <div>
          <input
            placeholder="Nomor Telepon"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-2 rounded"
          />
          {errorPhone && <p className="text-red-500 text-sm">{errorPhone}</p>}
        </div>


        <div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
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
          <div className="h-2 bg-gray-200 rounded mt-2">
            <div
              className="h-2 rounded bg-green-500 transition-all duration-300"
              style={{ width: `${strength}%` }}
            ></div>
          </div>
          <p className="text-right text-sm text-gray-700 mt-1">{strength}%</p>
          {errorPassword && <p className="text-red-500 text-sm">{errorPassword}</p>}
        </div>

    
        <div>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              placeholder="Konfirmasi Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border p-2 rounded pr-10"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600"
            >
              {showConfirm ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errorConfirm && <p className="text-red-500 text-sm">{errorConfirm}</p>}
        </div>


        <div className="flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-bold bg-gray-100 px-3 py-1.5 rounded">
              {captcha}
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

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Register
        </button>

        <p className="text-center text-sm">
          Sudah punya akun? <Link href="/auth/login">Login</Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
}