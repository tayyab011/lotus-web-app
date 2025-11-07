import React, { use, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";

const ForgetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { forgetpass } = use(AuthContext);
  const [email, setEmail] = useState("");


  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state?.email]);

  const handleForgetpass = (e) => {
    e.preventDefault();
    const emailValue = e.target.email.value;

    forgetpass(emailValue)
      .then(() => {
        e.target.reset();
        toast.info("Check your email and reset your password", {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
        });

      
        setTimeout(() => {
          const openGmail = window.confirm(
            "Do you want to open Gmail to reset your password?"
          );
          if (openGmail) {
            window.open("https://mail.google.com", "_blank");
          }
        }, 2000);
      })
      .catch((err) => {
       
        toast.error(err.message, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <title>Forget Password</title>
      <form
        onSubmit={handleForgetpass}
        className="md:w-4/12 w-full sm:w-9/12 mx-auto my-5 p-5 bg-gradient-to-r from-[#ea5a87] to-amber-100 rounded-lg shadow"
      >
        <h2 className="font-black text-2xl text-center gradient-text mb-4">
          Forgot your password?
        </h2>

        <fieldset className="flex flex-col justify-center items-center gap-3">
          <div className="w-full">
            <label htmlFor="email" className="font-bold block mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input w-full px-3 py-2 rounded bg-transparent"
              placeholder="Enter your email"
              required
            />
          </div>
          <button
            type="submit"
            className="btn mt-4 gradient-button gradient-text w-full"
          >
            <span className="gradient-text">Send Reset Link</span>
          </button>
        </fieldset>

        <div className="mt-5 text-center">
          <span
            onClick={() => navigate("/login")}
            className="text-sm inline-block mx-auto cursor-pointer font-semibold text-center my-5 hover:font-bold hover:underline"
          >
            Back to login page
          </span>
        </div>
      </form>
    </div>
  );
};

export default ForgetPassword;
