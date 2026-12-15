import React from 'react';
import PageHeader from '../components/PageHeader';

const TermsOfService = () => {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 w-full bg-[#0a0a0b] text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Legal"
          title="Terms of"
          highlight="Service"
          description="Effective Date: April 2026"
        />
        <div className="max-w-3xl space-y-7 sm:space-y-8 text-sm sm:text-base leading-relaxed text-neutral-300">
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the services provided by Messiora Solutions, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our services.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">2. Services</h2>
          <p>
            Messiora Solutions provides web development, software solutions, and related digital services. We reserve the right to modify or discontinue any service at any time without prior notice.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">3. User Responsibilities</h2>
          <ul className="list-disc list-inside ml-4 space-y-2">
            <li>Provide accurate and complete information</li>
            <li>Use our services only for lawful purposes</li>
            <li>Not engage in any activity that may harm or disrupt our systems</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">4. Intellectual Property</h2>
          <p>
            All content, designs, code, and materials provided by Messiora Solutions are the intellectual property of the company unless otherwise stated. You may not copy, reproduce, or distribute any content without prior written permission.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">5. Payments and Billing</h2>
          <p>
            All payments for services must be made as agreed upon. Failure to make payments may result in suspension or termination of services.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">6. Limitation of Liability</h2>
          <p>
            Messiora Solutions shall not be held liable for any indirect, incidental, or consequential damages arising from the use of our services.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">7. Termination</h2>
          <p>
            We reserve the right to suspend or terminate your access to our services at any time if you violate these terms.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">8. Third-Party Services</h2>
          <p>
            Our services may include integrations with third-party tools or platforms. We are not responsible for the practices or policies of these third parties.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">9. Changes to Terms</h2>
          <p>
            We may update these Terms of Service from time to time. Continued use of our services after changes means you accept the updated terms.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">10. Governing Law</h2>
          <p>
            These Terms shall be governed by and interpreted in accordance with the laws of Sri Lanka.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-2 text-white">11. Contact Us</h2>
          <p>
            If you have any questions about these Terms, please contact us at <a href="mailto:messiorasolutions@gmail.com" className="text-white underline">messiorasolutions@gmail.com</a>.
          </p>
        </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
