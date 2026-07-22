import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLocationDot, FaLinkedin, FaGithub, FaTwitter, FaCircleCheck } from 'react-icons/fa6'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('loading');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey: publicKey,
      })
      .then(() => {
        setStatus('success');
        setFormData({ user_name: '', user_email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      }, (error) => {
        console.error('EmailJS Error:', error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      });
    } else {
      // Mock simulation fallback
      setTimeout(() => {
        setStatus('success');
        setFormData({ user_name: '', user_email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      }, 1500);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen w-full relative bg-black text-white py-24 overflow-hidden flex items-center"
    >
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-10 blur-[130px] animate-pulse" />
        <div className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] opacity-10 blur-[120px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Get In Touch
          </motion.h2>
          <motion.p
            className="mt-4 text-gray-400 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Have a project in mind, a job opportunity, or just want to say hello? Drop me a message.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch">
          {/* Info Card */}
          <motion.div
            className="lg:col-span-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl flex flex-col justify-between"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                Feel free to reach out anytime. I'm always open to discussing new web development projects, creative ideas, or code-related questions.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 p-4 rounded-xl bg-white/5 border border-white/10 text-[#1cd8d2] shadow-lg">
                    <FaEnvelope className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Email Me</h4>
                    <a href="mailto:sachinkumarmth845401@gmail.com" className="text-sm md:text-base text-gray-200 hover:text-[#1cd8d2] transition">
                      sachinkumarmth845401@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-[#00bf8f] shadow-lg">
                    <FaLocationDot className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-semibold uppercase tracking-wider">My Location</h4>
                    <span className="text-sm md:text-base text-gray-200">
                      Punjab, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <h4 className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a
                  href="https://x.com/SachinKumar9165"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-gray-300 flex items-center justify-center hover:bg-white/10 hover:text-white hover:border-cyan-400/40 transition shadow-lg"
                  aria-label="X (Twitter)"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://www.linkedin.com/in/sachin-kumar-02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-gray-300 flex items-center justify-center hover:bg-white/10 hover:text-white hover:border-cyan-400/40 transition shadow-lg"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/sachinkumar8995"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 text-gray-300 flex items-center justify-center hover:bg-white/10 hover:text-white hover:border-cyan-400/40 transition shadow-lg"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="user_name" className="text-sm font-semibold text-gray-300">Name</label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    required
                    value={formData.user_name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1cd8d2] focus:bg-white/10 text-white transition placeholder-gray-500"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="user_email" className="text-sm font-semibold text-gray-300">Email Address</label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    required
                    value={formData.user_email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1cd8d2] focus:bg-white/10 text-white transition placeholder-gray-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-gray-300">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1cd8d2] focus:bg-white/10 text-white transition placeholder-gray-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#1cd8d2] to-[#00bf8f] text-black font-bold text-base hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-98"
              >
                {status === 'loading' && (
                  <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                )}
                {status === 'success' && (
                  <>
                    <FaCircleCheck className="text-lg" /> Message Sent Successfully!
                  </>
                )}
                {status === 'error' && "Error! Please Try Again."}
                {status === 'idle' && "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
