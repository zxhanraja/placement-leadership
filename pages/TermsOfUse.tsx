
import React from 'react';
import BackToHome from '../components/BackToHome';

const TermsOfUse: React.FC = () => {
  return (
    <div className="bg-neutral-50 min-h-screen py-32 md:py-48 px-4 sm:px-6">
      <BackToHome />
      <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-[60px] shadow-2xl border border-neutral-100 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 border-b-4 border-accent pb-4 inline-block">Terms of Use</h1>
        <p className="text-sm text-neutral-400 font-bold uppercase tracking-widest mb-10">Effective Date: January 30, 2026</p>
        
        <div className="space-y-10 text-neutral-600 leading-relaxed font-medium">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Agreement to Terms</h2>
            <p>Placement Leadership Private Limited ("Placement Leadership", "we", "us", or "our") provides an online platform and recruitment services. By accessing our website, using our AI tools, or registering as a candidate, you agree to comply with and be bound by these Terms of Use. These terms constitute a legally binding agreement between you and Placement Leadership.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Professional Integrity & Accuracy</h2>
            <p>As a recruitment platform, the quality of our service depends on the honesty of our users. You agree that all information provided—including academic qualifications, work experience, and personal details—is 100% accurate and verifiable. Submission of fraudulent documents or falsified resumes will result in immediate termination of your profile and may lead to blacklisting across our partner network.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Recruitment Process Disclosure</h2>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>No Guarantee:</strong> While we strive for excellence, registration with Placement Leadership does not guarantee employment or placement.</li>
              <li><strong>Interview Protocol:</strong> Candidates are expected to maintain professional conduct during interviews with potential employers. Failure to attend scheduled interviews without notice may result in account suspension.</li>
              <li><strong>Third-Party Hiring:</strong> Final hiring decisions are made solely by the respective employers. Placement Leadership is not responsible for the internal policies or employment contracts issued by third-party organizations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Intellectual Property</h2>
            <p>The content, layout, AI algorithms, and branding of the Placement Leadership website are the exclusive property of Placement Leadership Private Limited. You may not reproduce, reverse-engineer, or distribute any part of our platform for commercial gain without explicit written consent.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Limitation of Liability</h2>
            <p>Placement Leadership shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our services, including but not limited to loss of potential income, relocation costs incurred before a final contract is signed, or disputes between candidates and employers once a placement is finalized.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">6. Jurisdiction & Dispute Resolution</h2>
            <p>These terms are governed by the laws of the Republic of India. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts in Kolkata, West Bengal. Arbitration, if agreed upon, shall take place in Kolkata in accordance with the Arbitration and Conciliation Act, 1996.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
