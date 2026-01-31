
import React from 'react';
import BackToHome from '../components/BackToHome';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-neutral-50 min-h-screen py-32 md:py-48 px-4 sm:px-6">
      <BackToHome />
      <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-[60px] shadow-2xl border border-neutral-100 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 border-b-4 border-accent pb-4 inline-block">Privacy Policy</h1>
        <p className="text-sm text-neutral-400 font-bold uppercase tracking-widest mb-10">Last Updated: January 30, 2026</p>
        
        <div className="space-y-10 text-neutral-600 leading-relaxed font-medium">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Commitment to Privacy</h2>
            <p>At Placement Leadership, we recognize that privacy is a fundamental human right. We are committed to maintaining the highest standards of data protection, especially given our role in handling sensitive career and identity information for domestic and international recruitment. This policy outlines how we collect, process, and safeguard your personal data in compliance with the IT Act, 2000 (India) and international standards like GDPR where applicable.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Detailed Data Collection</h2>
            <p>To provide elite recruitment services, we collect several categories of information:</p>
            <ul className="list-disc pl-6 mt-4 space-y-3">
              <li><strong>Personal Identifiers:</strong> Legal name, date of birth, gender, and nationality (required for visa processing).</li>
              <li><strong>Professional Portfolio:</strong> Comprehensive CV/Resume, academic transcripts, professional certifications, and work history.</li>
              <li><strong>Contact Metadata:</strong> Valid email addresses, verified mobile numbers, and current residential address.</li>
              <li><strong>Verification Data:</strong> For overseas placements, we may collect passport details and police clearance certificates to ensure legal compliance.</li>
              <li><strong>Behavioral Data:</strong> Information about your job search preferences, interaction with our AI career coach, and application history.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Data Usage & Legal Basis</h2>
            <p>We process your data primarily to fulfill our contractual obligation to find you suitable employment. Specifically:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li><strong>Candidate Mapping:</strong> Using AI and human expertise to match your skill DNA with high-value roles.</li>
              <li><strong>Employer Presentation:</strong> Sharing your professional profile with vetted domestic and global partner organizations.</li>
              <li><strong>Regulatory Compliance:</strong> Sharing information with government bodies (like the Ministry of External Affairs) for legal overseas deployment.</li>
              <li><strong>Service Improvement:</strong> Enhancing our AI algorithms to provide better career advice and job recommendations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Cross-Border Data Transfers</h2>
            <p>Placement Leadership specialized in global mobility. When you apply for a role in the UK, UAE, USA, or other destinations, your data is transferred to entities outside of India. We ensure that these recipients provide an equivalent level of data protection and that transfers are conducted under strictly controlled legal frameworks and standard contractual clauses.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Security Infrastructure</h2>
            <p>Your data is stored on secure, encrypted servers. We employ multi-factor authentication for administrative access and use SSL/TLS encryption for all data in transit. We perform regular security audits of our Kolkata-based infrastructure to mitigate risks of unauthorized access or data leakage.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">6. Your Rights</h2>
            <p>As a data subject, you have the right to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Access and request a copy of your personal data stored with us.</li>
              <li>Rectify inaccurate or incomplete professional information.</li>
              <li>Request the deletion of your profile ("Right to be Forgotten") provided there are no ongoing legal or contractual obligations.</li>
              <li>Object to automated decision-making processes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">7. Contact Information</h2>
            <p>For any privacy-related concerns or to exercise your rights, please contact our Data Protection Officer at <strong>dpo@placementleadership.com</strong> or visit our office at Poddar Court, Kolkata.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
