"use client";

import { FaGoogle, FaGithub, FaFacebook, FaCheck } from "react-icons/fa";
import { toast } from "react-toastify";

const socialProviders = [
  {
    name: "Google",
    icon: <FaGoogle className="text-xl text-red-600" />,
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-xl text-gray-800" />,
  },
  {
    name: "Facebook",
    icon: <FaFacebook className="text-xl text-blue-600" />,
  },
];

export default function SocialAuth() {
  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} Login Berhasil!`, {
      position: "top-right",
      icon: <FaCheck className="text-green-400" />,
    });
  };

  return (
    <div className="space-y-4">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">
            Atau masuk dengan
          </span>
        </div>
      </div>

      {/* Social Buttons */}
      <div className="flex justify-center space-x-4">
        {socialProviders.map((provider) => (
          <button
            key={provider.name}
            onClick={() => handleSocialLogin(provider.name)}
            className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            {provider.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
