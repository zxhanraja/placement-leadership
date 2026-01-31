
import React from 'react';
import BackToHome from '../components/BackToHome';

const CookiePolicy: React.FC = () => {
  return (
    <div className="bg-neutral-50 min-h-screen py-32 md:py-48 px-4 sm:px-6">
      <BackToHome />
      <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-[60px] shadow-2xl border border-neutral-100 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 border-b-4 border-accent pb-4 inline-block">Cookie Policy</h1>
        <p className="text-sm text-neutral-400 font-bold uppercase tracking-widest mb-10">Last Updated: January 30, 2026</p>
        
        <div className="space-y-10 text-neutral-600 leading-relaxed font-medium">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Use of Tracking Technologies</h2>
            <p>Placement Leadership uses cookies and similar tracking technologies (like web beacons and pixels) to enhance your user experience and improve our recruitment platform. This policy explains what these technologies are and how we use them.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Categorization of Cookies</h2>
            <div className="space-y-6">
              <div className="bg-neutral-50 p-6 rounded-3xl border border-neutral-100">
                <h4 className="font-bold text-primary mb-2">Strictly Necessary Cookies</h4>
                <p className="text-sm">These are essential for the operation of our portal. They include, for example, cookies that enable you to log into secure areas like your Candidate Dashboard or apply for jobs securely.</p>
              </div>
              <div className="bg-neutral-50 p-6 rounded-3xl border border-neutral-100">
                <h4 className="font-bold text-primary mb-2">Analytical & Performance Cookies</h4>
                <p className="text-sm">These allow us to recognize and count the number of visitors and see how they move around our website. This helps us improve the way our website works, ensuring candidates find roles more easily.</p>
              </div>
              <div className="bg-neutral-50 p-6 rounded-3xl border border-neutral-100">
                <h4 className="font-bold text-primary mb-2">Targeting & Functional Cookies</h4>
                <p className="text-sm">These record your visit to our website, the pages you have visited, and the links you have followed. We use this to make our website and the job alerts we send more relevant to your professional interests.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. AI Service Cookies</h2>
            <p>Our AI Career Coach uses session-based cookies to maintain the context of your conversation during a visit. These cookies do not store personal professional data permanently but are vital for the logic of the advice generated for your specific profile.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Managing Your Preferences</h2>
            <p>Most browsers automatically accept cookies, but you can usually modify your browser setting to decline cookies if you prefer. However, if you choose to decline cookies, you may not be able to sign in or use other interactive features of our recruitment portal.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Third-Party Integration</h2>
            <p>We use third-party services like Google Analytics and Web3Forms. These service providers may set their own cookies on your browser. We do not control the use of these third-party cookies and suggest you check the privacy policy of these services.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
