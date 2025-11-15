import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { getExpiredTime, mailVerfication } from "./authServices";
import { useNavigate } from "react-router-dom";

export default function EmailVerification({ userId }) {
  const [timer, setTimer] = useState(0);
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);
  const [error, setError] = useState({ status: false, msg: "" });

  const email = useSelector((state) => state.auth.email);
  const navigate = useNavigate();

  // ⏳ Fetch expiry time once
  useEffect(() => {
    const fetchOtpExpiry = async () => {
      try {
        const res = await getExpiredTime({ userId });
        setTimer(res.expiresInSeconds);
      } catch (err) {
        console.error("Error fetching OTP expiry:", err);
      }
    };
    fetchOtpExpiry();
  }, [userId]);

  // ⏰ Countdown timer
  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          setError({ status: true, msg: "The OTP has expired" });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  // 📥 Handle OTP input change
  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, ""); // only digits
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };

  // 🔙 Handle backspace navigation
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // 📋 Handle OTP paste (auto fill all)
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;

    const newOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      newOtp[i] = pasted[i] || "";
    }
    setOtp(newOtp);

    // Focus last filled box
    const last = Math.min(pasted.length, 6) - 1;
    if (inputRefs.current[last]) inputRefs.current[last].focus();
  };

  // 🚀 Submit OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (timer === 0) return;
      const fullOtp = parseInt(otp.join(""));

      const res = await mailVerfication({ userId, otp: fullOtp });

      document.cookie = `userId=${res.userId}; path=/; max-age=3600`;
      document.cookie = `role=admin; path=/; max-age=3600`;

      navigate("/admin");
    } catch (err) {
      setError({ status: true, msg: err.message });
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-8">
        <h2 className="text-2xl font-bold text-amber-800 mb-2 text-center">
          OTP Verification
        </h2>
        <p className="text-amber-600 text-center mb-6">
          We've sent a verification code to your email
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error.status && (
            <p className="text-red-600 text-center">{error.msg}</p>
          )}

          <div className="flex justify-center space-x-3">
            {otp.map((digit, i) => (
              <input
                key={i}
                type="text"
                maxLength="1"
                className="w-12 h-12 text-center border-2 border-gray-300 rounded-lg text-xl font-semibold focus:outline-none focus:border-amber-500 transition-all"
                value={digit}
                onChange={(e) => handleChange(e, i)}
                onPaste={handlePaste}
                onKeyDown={(e) => handleKeyDown(e, i)}
                ref={(el) => (inputRefs.current[i] = el)}
                disabled={timer === 0}
              />
            ))}
          </div>

          <div className="text-center">
            <p className="text-amber-700 text-sm mb-4">
              Code expires in:{" "}
              <span className="font-semibold">
                {minutes}:{seconds.toString().padStart(2, "0")}
              </span>
            </p>
            <button
              type="button"
              className="text-amber-600 hover:text-amber-800 font-medium text-sm transition duration-200"
              disabled
            >
              Resend code in <span id="resend-countdown">60</span>s
            </button>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition duration-200"
          >
            Verify & Continue
          </button>
        </form>

        <div className="mt-6 text-center">
          <a
            href="#"
            className="text-sm text-amber-600 hover:text-amber-800 transition duration-200 flex items-center justify-center"
          >
            <i className="fas fa-arrow-left mr-2"></i> Back to Sign In
          </a>
        </div>
      </div>
    </div>
  );
}
