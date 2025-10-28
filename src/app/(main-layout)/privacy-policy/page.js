import React from 'react'

const Page = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#F9F6FB] py-10 px-2">
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-[#ED47FF]/10 p-8">
      <h1 className="text-3xl font-bold mb-6 text-[#040404]">Privacy Policy</h1>
      <p className="mb-6 text-[#444]">
        Your privacy is important to us. This policy explains how <span className="text-[#ED47FF] font-semibold">CALLIFY</span> collects, uses, and protects your data.
      </p>
      <ul className="list-disc pl-6 mb-6 space-y-3 text-[#040404]">
        <li>
          <span className="font-semibold text-[#ED47FF]">Data Collection:</span> We collect personal information such as your name, email, and billing details when you book a session or interact with our platform.
        </li>
        <li>
          <span className="font-semibold text-[#ED47FF]">Usage:</span> Your data is used solely to deliver our services, process payments, communicate updates, and improve user experience.
        </li>
        <li>
          <span className="font-semibold text-[#ED47FF]">Storage:</span> Data is securely stored and never sold to third parties. We use GDPR-compliant processors (e.g. Stripe, MailerLite).
        </li>
        <li>
          <span className="font-semibold text-[#ED47FF]">Third Parties:</span> Your information may be shared with creators only for the purpose of scheduling your booked session.
        </li>
      </ul>
      <p className="mb-8 text-[#444]">
        You have the right to request access to or deletion of your data by contacting us at{' '}
        <a href="mailto:team@callify.tv" className="text-[#ED47FF] underline font-medium">team@callify.tv</a>.
      </p>
      <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#040404]">Creator Policy</h2>
      <ul className="list-disc pl-6 mb-6 space-y-3 text-[#040404]">
        <li>
          <span className="font-semibold text-[#ED47FF]">Revenue Split:</span> You receive <span className="font-bold">70%</span> of net revenue generated from bookings. CALLIFY retains a <span className="font-bold">30%</span> platform fee. High-performing creators may be offered reduced fees upon review.
        </li>
        <li>
          <span className="font-semibold text-[#ED47FF]">Availability:</span> You are responsible for setting your own availability and must honor confirmed bookings or provide 24h notice for cancellations.
        </li>
        <li>
          <span className="font-semibold text-[#ED47FF]">Conduct:</span> All interactions must remain professional and appropriate. Abusive or harmful behavior will result in removal from the platform.
        </li>
        <li>
          <span className="font-semibold text-[#ED47FF]">Content Usage:</span> CALLIFY may use screenshots, thumbnails, or short excerpts (with your approval) for promotional purposes.
        </li>
      </ul>
      <p className="text-[#444]">
        A formal agreement may be required for long-term partnerships or agency-represented creators.
      </p>
    </div>
  </div>
)

export default Page