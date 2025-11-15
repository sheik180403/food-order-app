import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBirthdayCake,
  faCookieBite,
  faIceCream,
} from "@fortawesome/free-solid-svg-icons";
import { EmailVerification, LoginForm } from "../../features/auth-feat";
import { redirect, useSearchParams } from "react-router-dom";

function LoginPage() {
  const [searchParms] = useSearchParams();
  const email_verification = searchParms.get("email-verification") === "true";
  const userId = searchParms.get("userId");

  // console.log(email_verification, userId);
  return (
    <>
      <div className="bg-gradient-to-br from-amber-50 to-pink-50 min-h-screen  flex items-center justify-center cake-pattern">
        <div className="max-w-md w-full mx-4">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-amber-800 mb-2">
              Cake Builder
            </h1>
            <p className="text-amber-600 text-lg">
              Welcome back to your sweet dashboard
            </p>
          </div>

          {email_verification ? (
            <EmailVerification userId={userId} />
          ) : (
            <LoginForm />
          )}

          <div className="flex justify-center mt-8 space-x-3 text-amber-500">
            <FontAwesomeIcon icon={faBirthdayCake} />
            <FontAwesomeIcon icon={faCookieBite} />
            <FontAwesomeIcon icon={faIceCream} />
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
