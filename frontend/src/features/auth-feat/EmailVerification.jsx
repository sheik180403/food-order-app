import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { getExpiredTime, mailVerfication } from "./authServices";
import { useNavigate } from "react-router-dom";

export default function EmailVerification({ userId }) {
  const [timer, setTimer] = useState(0); // 5 minutes
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);

  const navigate = useNavigate();

  const [error, setError] = useState({
    status: false,
    msg: "",
  });

  const email = useSelector((state) => state.auth.email);
  // console.log(timer);

  useEffect(() => {
    const getdetailsOtp = async () => {
      try {
        let otpExpired;

        otpExpired = await getExpiredTime({ userId });

        setTimer(otpExpired.expiresInSeconds);
      } catch (err) {}
    };
    getdetailsOtp();
  }, []);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData("Text");
    if (/^[0-9]{6}$/.test(pasteData)) {
      const digits = pasteData.split("");
      setOtp(digits);

      // Focus last field
      inputRefs.current[5]?.focus();
    }
  };
  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          setError({
            status: true,
            msg: "The OTP has expired",
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (timer === 0) return;
      const fullOtp = parseInt(otp.join(""));
      // console.log("Submitted OTP:", fullOtp, userEmail.email);

      // Submit OTP to server
      const res = await mailVerfication({
        userId,
        otp: fullOtp,
      });

      document.cookie = `userId=${res.userId}; path=/; max-age=3600`;
      document.cookie = `role=admin; path=/; max-age=3600`;

      navigate("/");
    } catch (err) {
      setError({
        status: true,
        msg: err.message,
      });
    }
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <>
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
                  type="text"
                  key={i}
                  maxLength="1"
                  className="otp-input"
                  pattern="[0-9]"
                  inputMode="numeric"
                  autoComplete="one-time-code"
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
                Code expires in:
                <span id="countdown" className="font-semibold">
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
    </>
  );
}
