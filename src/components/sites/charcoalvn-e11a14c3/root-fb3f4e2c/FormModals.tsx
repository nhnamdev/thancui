'use client';

import { useState, useEffect, useRef } from 'react';

interface FormModalsProps {
  activeModal: 'catalogue' | 'requirement' | 'sample' | null;
  onClose: () => void;
}

export default function FormModals({ activeModal, onClose }: FormModalsProps) {
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    activeModal === 'catalogue' ? 'I would like to receive the Catalogue, please contact me' : ''
  );

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [countdown, setCountdown] = useState(15);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (status === 'success') {
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            onClose();
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [status, onClose]);

  if (!activeModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!businessName.trim()) {
      setErrorMsg('Please enter your business name.');
      return;
    }
    if (phone.replace(/\s/g, '').length < 9) {
      setErrorMsg('Please enter a valid phone number (at least 9 digits).');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('sending');

    // Simulate AJAX POST API request
    setTimeout(() => {
      setStatus('success');
      // Reset inputs
      setFullName('');
      setBusinessName('');
      setPhone('');
      setEmail('');
    }, 1500);
  };

  const getTitle = () => {
    if (activeModal === 'catalogue') return 'Get our catalogue';
    if (activeModal === 'requirement') return 'Send your Requirement';
    return 'Get Free Sample';
  };

  const getDesc = () => {
    return "Fill out our inquiry form and we'll be in touch with you shortly.";
  };

  const getPlaceholder = () => {
    if (activeModal === 'catalogue') return 'Leave Message';
    if (activeModal === 'requirement') {
      return 'Tell us what you are looking for — product type, estimated quantity, packaging preference, destination country/port, and any special requirements. Our team will recommend suitable products and provide a customized quotation based on your needs.';
    }
    return 'Tell us your sample requirements (product type, quantity, size, shape, and address). We will prepare the sample and provide the lowest available delivery charge for your approval.';
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999999] p-4 font-sans overflow-y-auto">
      {/* Click outside to close backdrop */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Card Panel */}
      <div className="relative bg-white text-[#222] rounded-sm shadow-2xl w-full max-w-[550px] p-[25px] sm:p-[35px] z-10 animate-fade-in">
        {/* Close cross icon button */}
        <button
          onClick={onClose}
          className="absolute top-[15px] right-[15px] text-[28px] leading-[1] text-[#999] hover:text-black transition-colors cursor-pointer"
        >
          &times;
        </button>

        {status === 'success' ? (
          /* Success Screen */
          <div className="text-center py-6">
            <div className="w-[60px] h-[60px] bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-[24px]">
              <i className="fa-solid fa-check"></i>
            </div>
            <h2 className="text-[22px] font-bold text-green-700 mb-2">Submission Successful!</h2>
            <p className="text-[14px] text-gray-600 mb-4">
              Thank you. We have received your inquiry and our team will get back to you shortly.
            </p>
            <p className="text-[12px] text-gray-400">
              This popup will automatically close in <span className="font-bold text-[#dd3333]">{countdown}</span> seconds.
            </p>
            <button
              onClick={onClose}
              className="mt-6 bg-[#dd3333] hover:bg-black text-white px-6 py-2 uppercase font-bold text-[12px] tracking-wider rounded-sm transition-colors cursor-pointer"
            >
              Close Now
            </button>
          </div>
        ) : (
          /* Form Screen */
          <>
            <h2 className="text-[24px] font-bold mb-1 text-center">{getTitle()}</h2>
            <p className="text-[13px] text-gray-500 mb-6 text-center">{getDesc()}</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Full Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[13px] font-bold text-gray-700">
                  Full Name <span className="text-[#dd3333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={status === 'sending'}
                  className="border border-[#ccc] px-3 py-2 text-[14px] rounded-sm outline-none focus:border-[#dd3333] transition-colors bg-white"
                />
              </div>

              {/* Business Name */}
              <div className="flex flex-col gap-1">
                <label className="text-[13px] font-bold text-gray-700">
                  Business Name <span className="text-[#dd3333]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Business Name *"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  disabled={status === 'sending'}
                  className="border border-[#ccc] px-3 py-2 text-[14px] rounded-sm outline-none focus:border-[#dd3333] transition-colors bg-white"
                />
              </div>

              {/* Row: Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[13px] font-bold text-gray-700">
                    Phone Number <span className="text-[#dd3333]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Phone Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9\s]/g, ''))}
                    disabled={status === 'sending'}
                    className="border border-[#ccc] px-3 py-2 text-[14px] rounded-sm outline-none focus:border-[#dd3333] transition-colors bg-white"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[13px] font-bold text-gray-700">
                    Email <span className="text-[#dd3333]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'sending'}
                    className="border border-[#ccc] px-3 py-2 text-[14px] rounded-sm outline-none focus:border-[#dd3333] transition-colors bg-white"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1">
                <label className="text-[13px] font-bold text-gray-700">Leave Message</label>
                <textarea
                  rows={4}
                  placeholder={getPlaceholder()}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={status === 'sending'}
                  className="border border-[#ccc] px-3 py-2 text-[14px] rounded-sm outline-none focus:border-[#dd3333] transition-colors bg-white resize-none"
                />
              </div>

              {/* Error messages inside form */}
              {errorMsg && (
                <div className="text-[13px] text-[#dd3333] font-bold">{errorMsg}</div>
              )}

              {/* Submit button wrapper */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-[#dd3333] hover:bg-black text-white py-3 rounded-sm font-bold uppercase tracking-wider text-[14px] transition-colors mt-2 disabled:bg-gray-400 cursor-pointer"
              >
                {status === 'sending' ? 'Sending...' : activeModal === 'catalogue' ? 'Download catalogue' : 'Submit'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
