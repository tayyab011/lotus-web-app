import { motion } from "framer-motion";
import { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
import Lodaer from "../components/Lodaer";
import { toast } from "react-toastify";

const Contact = () => {
  const { loading } = use(AuthContext);

  const submitS = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    if (!name || !email || !message) {
      toast.error("Please fill in all fields!");
      return;
    }

    toast.success(
      `Thank you, ${name}, for contacting us! We will get back to you soon.`,
      {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      }
    );

    e.target.reset(); // reset form after submit
  };

  if (loading) return <Lodaer />;

  return (
    <div className="min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-10 gradient-text"
        >
          Contact Us
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="card bg-gradient-to-r from-[#f55a8b] to-amber-100 shadow-xl p-6"
          >
            <h2 className="text-2xl gradient-text font-bold mb-4">
              Send a Message
            </h2>

            <form onSubmit={submitS} className="fieldset flex flex-col gap-3">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input input-bordered bg-transparent"
                placeholder="Your name"
              />

              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input input-bordered bg-transparent"
                placeholder="Your email"
              />

              <label className="label">Message</label>
              <textarea
                name="message"
                className="textarea textarea-bordered h-32 bg-transparent"
                placeholder="Write your message..."
              ></textarea>

              <button
                type="submit"
                className="btn gradient-button w-full mt-4 gradient-text"
              >
                <span className="gradient-text">Send</span>
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="card bg-gradient-to-r from-[#e74c7d] to-amber-100 shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold mb-4 gradient-text">
              Get in Touch
            </h2>

            <p className="mb-4 gradient-text font-bold">
              If you have any questions, suggestions, or want to collaborate,
              feel free to reach out!
            </p>

            <div className="space-y-3">
              <p className="text-lg gradient-text font-bold">
                <span className="font-semibold gradient-text">Email:</span>{" "}
                tayyabmd00001@gmail.com
              </p>
              <p className="text-lg gradient-text">
                <span className="font-semibold gradient-text">Phone:</span> +880
                1644385198
              </p>
              <p className="text-lg gradient-text">
                <span className="font-semibold gradient-text">Location:</span>{" "}
                Dhaka, Bangladesh
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
