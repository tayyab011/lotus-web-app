import React, { use, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { auth } from "../firebase/firebase.init";
import { toast } from "react-toastify";
import Lodaer from "../components/Lodaer";
import { motion, useScroll } from "framer-motion";

const MyProfilePage = () => {
  const { UpdateUser, setUser, user, loading } = use(AuthContext);
 
  const updateusers = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.files[0];
   
    const formData = new FormData();
    formData.append("image", photo);
  await  fetch(
      `https://api.imgbb.com/1/upload?key=9b2c1767772c055fb77f5c2ffb1ba293`,
      {
        method: "POST",
        body: formData,
      }
    )
      .then((res) => res.json())
      .then((data) => {
  const photoURL=data?.data?.url;
    UpdateUser({ displayName: name, photoURL: photoURL })
      .then(() => {
        setUser({ ...auth.currentUser });
        toast.success("user updated successfully", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        e.target.reset();
      })
      .catch((err) => alert(err.message)); 
      });
 
  
  };

  if (loading) {
    return <Lodaer />;
  } else {
    return (
      <div>
        <title>{`${user?.displayName}`}</title>
        <div className="flex justify-center items-center min-h-screen">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              scale: { type: "spring", visualDuration: 0.4, bounce: 0.3 },
            }}
            className="card bg-gradient-to-r from-[#ea5a87]  to-amber-100  w-full max-w-sm shrink-0 shadow-2xl"
          >
            <div className="card-body ">
              <h2 className="font-bold text-2xl text-center">
                Update Your Profile
              </h2>
              <form onSubmit={updateusers}>
                <fieldset className="fieldset">
                  <label className="label">name</label>
                  <input
                    name="name"
                    type="text"
                    className="input bg-transparent border-0 outline-0 focus:ring-1 focus:ring-secondary focus:bg-transparent active:bg-transparent text-black placeholder-gray-500"
                    placeholder="name"
                    value={user?.displayName}
                    onChange={(e) =>
                      setUser({ ...user, displayName: e.target.value })
                    }
                  />
                  <label className="label">photo url</label>
                  {/*  <input
                 name="photo"
                 onChange={(e) =>
                   setUser({ ...user, photoURL: e.target.value })
                 }
                 type="text"
                 className="input bg-transparent border-0 outline-0 focus:ring-1 focus:ring-secondary focus:bg-transparent active:bg-transparent text-black placeholder-gray-500"
                 placeholder="photoUrl"
                 value={user?.photoURL}
               />
 */}
                  <input
                    name="photo"
                     onChange={(e) =>
                   setUser({ ...user, photoURL: e.target.value })
                 } 
                    type="file"
                    className="input bg-transparent cursor-pointer border-0 outline-0 focus:ring-1 focus:ring-secondary focus:bg-transparent active:bg-transparent text-black placeholder-gray-500"
                    placeholder="photoUrl"
                    /* value={user?.photoURL} */
                  />
                  <button
                    type="submit"
                    className="btn mt-4 gradient-button gradient-text"
                  >
                    <span className="gradient-text">Update Profile</span>
                  </button>
                </fieldset>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }
};

export default MyProfilePage;
