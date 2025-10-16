import React from "react";

export default function EmailVerification() {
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

          <form className="space-y-6">
            <div className="flex justify-center space-x-3">
              {[...Array(6)].map((_, index) => (
                <input
                  type="text"
                  key={index}
                  maxLength="1"
                  className="otp-input"
                  pattern="[0-9]"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                />
              ))}
            </div>

            <div className="text-center">
              <p className="text-amber-700 text-sm mb-4">
                Code expires in:
                <span id="countdown" className="font-semibold">
                  05:00
                </span>
              </p>
              <button
                type="button"
                id="resend-btn"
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
