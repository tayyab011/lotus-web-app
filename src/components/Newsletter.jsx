import React from 'react';
import { toast } from 'react-toastify';

const Newsletter = () => {

    const newsletter=(e)=>{
e.preventDefault();
const email=e.target.email.value

toast.info(`Thanks for subscribing, ${email}!`, {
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
    return (
      <div className=" py-5">
        <div className="py-5 space-y-4">
          <h1 className="text-2xl md:text-4xl font-bold  text-center gradient-text">
            Subscrib To Our <br /> <span>NewsLetter</span>
          </h1>
          <p className="text-center font-medium gradient-text">
            {" "}
            Subscrib To Our NewsLetter and stay updated as always
          </p>
        </div>

        <div className="flex justify-center items-center py-5">
          <form onSubmit={newsletter} className="join">
            <div>
              <label className="input validator join-item">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </g>
                </svg>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  className="text-black outline-none  focus:ring-0 no-focus  placeholder-gray-400 rounded-full"
                  required
                />
              </label>
              <div className="validator-hint hidden">
                Enter valid email address
              </div>
            </div>
            <button
              type="submit"
              className="btn bg-[#c0392b]  join-item  text-white font-bold"
            >
              Join
            </button>
          </form>
        </div>
      </div>
    );
};

export default Newsletter;