import React, { useState } from 'react';

export const FooterNewsletter: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert("Please agree to the Privacy Policy.");
      return;
    }
    console.log("Subscribing:", { name, email });
    alert(`Thanks for subscribing, ${name}!`);
    setName('');
    setEmail('');
    setAgreed(false);
  };

  return (
    <div className="flex flex-col pt-2">
      <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide opacity-80">
        Stay Updated
      </h4>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="sr-only" htmlFor="footer-name">
            Name
          </label>
          <input
            className="w-full rounded-md border border-gray-700 bg-input-dark text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent px-4 py-3 transition-colors outline-none"
            id="footer-name"
            placeholder="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="footer-email">
            Email
          </label>
          <input
            className="w-full rounded-md border border-gray-700 bg-input-dark text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent px-4 py-3 transition-colors outline-none"
            id="footer-email"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="flex items-start gap-3 mt-2">
          <div className="flex h-6 items-center">
            <input
              className="h-4 w-4 rounded border-gray-600 bg-transparent text-primary focus:ring-primary focus:ring-offset-background-dark cursor-pointer"
              id="footer-comments"
              name="comments"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
          </div>
          <div className="text-xs leading-5">
            <label className="font-normal text-gray-400 cursor-pointer" htmlFor="footer-comments">
              By checking the box, I agree to and accept the Privacy Policy and Terms
              of Service.
            </label>
          </div>
        </div>
        <button
          className="mt-2 w-full bg-white text-background-dark font-bold rounded-md py-3 px-4 hover:bg-gray-200 transition-colors shadow-lg hover:shadow-xl active:scale-[0.99]"
          type="submit"
        >
          Get Latest updates
        </button>
      </form>
    </div>
  );
};