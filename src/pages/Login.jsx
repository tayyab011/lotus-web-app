import React, { use, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import Lodaer from '../components/Lodaer';
import { motion } from 'framer-motion';
import { IoIosEyeOff } from 'react-icons/io';
import { FaEye } from 'react-icons/fa';

const Login = () => {
  const emailRef = useRef(null);
  const [showpass, setShowpass] = useState(false);
  const [err,seterr]=useState("")
  const [errpass, seterrpass] = useState("");
    const { loginUser, setUser, gglesignin, loading } = use(AuthContext);
const location=useLocation()
const navigate=useNavigate()
console.log(location.state);
const loginHandler=(e)=>{
   e.preventDefault();
    
   const email =e.target.email.value
   const password = e.target.password.value;
    const regexEmail = /^[a-z0-9._%+-]+@gmail\.com$/;
if (email.length === 0) {
  seterr("enter your email");
  return;
} else {
  seterr("");
}

if (!regexEmail.test(email)) {
  seterr("invalid email");
  return;
} else {
  seterr("");
}
const hasUppercase = /[A-Z]/;
const hasLowercase = /[a-z]/;
const minLength = /.{6,}/;

if (password.length===0) {
  seterrpass("enter your password");
  return;
} else {
  seterrpass("");
}
if (!minLength.test(password)) {
  seterrpass("Password must be at least 6 characters long.");
  return;
} else {
  seterrpass("");
}
if (!hasLowercase.test(password)) {
  seterrpass("Password must contain at least one lowercase letter.");
  return;
} else {
  seterrpass("");
}
if (!hasUppercase.test(password)) {
  seterrpass("Password must contain at least one uppercase letter.");
  return;
} else {
  seterrpass("");
}



loginUser(email, password).then(res=>{
   
    setUser(res.user);
  e.target.reset();
  toast.success("User Login Successfull", {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  });
navigate(`${location.state ? location.state : "/" }`);

}).catch(err=>{
    if ((err.message === "Firebase: Error (auth/invalid-credential).")) {
           toast.error(`incorrect email or password`, {
             position: "top-right",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: false,
             pauseOnHover: true,
             draggable: true,
             progress: undefined,
             theme: "colored",
           });
    }
 
})
}
const googleSignIn = () => {
  gglesignin()
    .then((res) => {
      setUser(res.user);
      toast.success("User Login Successfull", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      navigate(`${location.state ? location.state : "/"}`)
     
    })
    .catch((err) =>toast.error(`${err.message}`, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    
    }));
};
 const handleForgetPassword = () => {
   const currentEmail = emailRef.current.value || "";
   navigate("/forgetpass", { state: { email: currentEmail } });
 };

if (loading) {
return (<Lodaer/>)

}else{
 return (
   <div className="flex justify-center items-center min-h-screen">
     <title>Login</title>
     <motion.div
       initial={{ opacity: 0, scale: 0.95 }}
       animate={{ opacity: 1, scale: 1 }}
       transition={{
         duration: 0.4,
         scale: { type: "spring", visualDuration: 0.4, bounce: 0.3 },
       }}
       className="card  bg-gradient-to-r from-[#ea5a87]  to-amber-100 w-full max-w-sm shrink-0 shadow-2xl"
     >
       <div className="card-body">
         <h2 className="font-black text-2xl text-center gradient-text">
           Login Your Account
         </h2>
         <form onSubmit={loginHandler}>
           <fieldset className="fieldset">
             <label className="label">Email</label>
             <input
               ref={emailRef}
               name="email"
               type="email"
               className="input bg-transparent border-0 outline-0 focus:ring-1 focus:ring-secondary focus:bg-transparent active:bg-transparent text-black placeholder-gray-500"
               placeholder="Email"
             />
             {err && <p className="text-black font-bold   py-1">{err}</p>}
             <label className="label">Password</label>
             <div className="relative">
               <input
                 name="password"
                 type={showpass ? "text" : "password"}
                 className="input bg-transparent border-0 outline-0 focus:ring-1 focus:ring-secondary focus:bg-transparent active:bg-transparent text-black placeholder-gray-500"
                 placeholder="Password"
               />
               <button
                 type="button"
                 className="absolute top-3 cursor-pointer right-6 z-10"
                 onClick={() => setShowpass(!showpass)}
               >
                 {showpass ? <FaEye /> : <IoIosEyeOff />}
               </button>
             </div>

             {errpass && (
               <p className="text-black font-bold  py-1">{errpass}</p>
             )}

             <div>
               <a onClick={handleForgetPassword} className="link link-hover">
                 Forgot password?
               </a>
             </div>

             {/*   <button type="submit" className="btn btn-neutral mt-4"></button> */}
             <button
               type="submit"
               className="btn mt-4 gradient-button gradient-text"
             >
               <span className="gradient-text"> Login</span>
             </button>
             <div className="divider">OR</div>
             <button
               type="button"
               onClick={googleSignIn}
               className="btn bg-white text-black border-[#e5e5e5]"
             >
               <svg
                 aria-label="Google logo"
                 width="16"
                 height="16"
                 xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 512 512"
               >
                 <g>
                   <path d="m0 0H512V512H0" fill="#fff"></path>
                   <path
                     fill="#34a853"
                     d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                   ></path>
                   <path
                     fill="#4285f4"
                     d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                   ></path>
                   <path
                     fill="#fbbc02"
                     d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                   ></path>
                   <path
                     fill="#ea4335"
                     d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                   ></path>
                 </g>
               </svg>
               Login with Google
             </button>
             <div>
               <div className="link link-hover">
                 Dont Have an account?{" "}
                 <Link
                   to="/register"
                   className="font-bold text-black  text-md "
                 >
                   Register
                 </Link>
               </div>
             </div>
           </fieldset>
         </form>
       </div>
     </motion.div>
   </div>
 );
}

   
};

export default Login;