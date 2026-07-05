import React, { useState, useRef,useEffect } from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import * as contactService from "../services/ContactService.js"

// export const Contact = () => {

//   const [showSpinner, setShowSpinner] = useState(false);
//   const [buttonText, setButtonText] = useState("Send Message")
//     const [error, setError] = useState(null); // disables button immediately
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [formData, setFormData] = useState({
//       name:"",
//       email:"",
//       phone:"",
//       message:""
//     })
 
//   const handleChange = (e)=>{
//     setFormData({...formData, [e.target.name]: e.target.value});
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log(formData);

//     if (!formData.name || !formData.email || !formData.message || !formData.phone){
//       setError("All fields are required.")
//       return;
//     }
    
//     setError(null);
//     setShowSpinner(true);
//     setIsSubmitting(true); // button is being clicked by us. button disable bhayo.
   
//     setTimeout(() => {
//       setShowSpinner(false);
//        setIsSubmitting(false); // button enable after 2 s.
//        toast.success("Message sent successfully.")
//        setButtonText("03:00")
//        setFormData({
//         name:"",
//         email:"",
//         phone:"",
//         message:""
//        })

//     }, 2000);
//   };

export const Contact = () => {
  const [showSpinner, setShowSpinner] = useState(false);
  const [buttonText, setButtonText] = useState("Send Message");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const timerRef = useRef(null); // to clear interval

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message ||
      !formData.phone
    ) {
      setError("All fields are required.");
      return;
    }

    setError(null);
    setShowSpinner(true);
    setIsSubmitting(true);

   try {
    const res = await contactService.sendMessage(formData.name, formData.email, formData.phone, formData.message)
    if (res.success){
      setShowSpinner(false);
      toast.success("Message sent successfully.");

      // reset form
      setFormData({ name: "", email: "", phone: "", message: "" });

      // start 3 min countdown
      let timeLeft = 180; // seconds
      setButtonText(formatTime(timeLeft));

      timerRef.current = setInterval(() => {
        timeLeft -= 1;
        if (timeLeft <= 0) {
          clearInterval(timerRef.current);
          setIsSubmitting(false);
          setButtonText("Send Message");
        } else {
          setButtonText(formatTime(timeLeft));
        }
      }, 1000);
    }else{
      toast.error(res.error.message);
       setShowSpinner(false);
       setIsSubmitting(false);
    }
   } catch (error) {
    toast.error(error.message);
    setShowSpinner(false);
    setIsSubmitting(false);
   }
  };

  // cleanup timer if component unmounts
  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 px-4 md:px-20 py-12">
      {/* Centered spinner overlay (appears after 1s) */}
      {showSpinner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="w-14 h-14 rounded-full border-4 border-gray-200 border-t-red-500 animate-spin" />
        </div>
      )}

      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-10">
        Home / <span className="text-black font-medium">Contact</span>
      </div>

      <div className="flex flex-col md:flex-row gap-10 justify-center items-start">
        {/* Left Info Section */}
        <div className="w-full md:w-1/3 bg-white shadow rounded-lg p-8 space-y-8">
          {/* Call To Us */}
          <div className="flex items-start gap-4">
            <div className="bg-red-500 text-white p-3 rounded-full text-lg">
              <FaPhoneAlt />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Call To Us</h3>
              <p className="text-sm text-gray-700">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-sm font-medium mt-2">Phone: +8801611122222</p>
            </div>
          </div>

          <hr className="border-t border-gray-300" />

          {/* Write To Us */}
          <div className="flex items-start gap-4">
            <div className="bg-red-500 text-white p-3 rounded-full text-lg">
              <FaEnvelope />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Write To US</h3>
              <p className="text-sm text-gray-700 mb-2">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="text-sm font-medium">
                Emails: customer@exclusive.com
              </p>
              <p className="text-sm font-medium">
                Emails: support@exclusive.com
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="w-full md:w-2/3 bg-white shadow rounded-lg p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 h-full">
            {/* Input Fields */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                className="bg-gray-100 px-4 py-3 text-sm rounded-md border border-gray-200 outline-none"
              />
              <input
                type="email"
                placeholder="Your Email *"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="bg-gray-100 px-4 py-3 text-sm rounded-md border border-gray-200 outline-none"
              />
              <input
                type="tel"
                placeholder="Your Phone *"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={isSubmitting}
                className="bg-gray-100 px-4 py-3 text-sm rounded-md border border-gray-200 outline-none"
              />
            </div>

            <textarea
              rows={6}
              onChange={handleChange} // ✅ add
              placeholder="Your Message *"
              name="message"
              value={formData.message}
              disabled={isSubmitting}
              className="bg-gray-100 px-4 py-3 text-sm rounded-md border border-gray-200 resize-none outline-none"
            />

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="text-right">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-8 py-3 rounded-md font-semibold text-white transition ${
                  isSubmitting
                    ? "bg-red-400 cursor-not-allowed"
                    : "bg-red-500 hover:bg-red-600"
                }`}
              >
                {showSpinner ? "Loading..." : buttonText}
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};
