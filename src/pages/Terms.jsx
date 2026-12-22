import { Link } from 'react-router-dom';
import { SITE } from '../config/site';

export default function Terms() {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-2 text-4xl">Terms and Conditions</h1>
      <p className="mt-2 text-sm text-ink-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed [&_h2]:mb-2 [&_h2]:text-2xl [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1">

        <section><h2>1. About these terms</h2>
          <p>By using this website and requesting services from {SITE.name} you agree to these terms. If you do not agree, please do not use the website.</p>
        </section>

        <section><h2>2. What the website does</h2>
          <p>The website provides information about our services and lets you request appointments. A request is <strong>not a confirmed booking</strong>. Requests start as <em>Pending Confirmation</em> and become confirmed only when the center contacts you and agrees the date, time, place and fee with you. Opening WhatsApp does not notify us: the prefilled message must be sent by you.</p>
        </section>

        <section><h2>3. Not for emergencies</h2>
          <p>This website and our WhatsApp line are not emergency services. If you or someone else is in immediate danger or at risk of self-harm, go to the nearest hospital or contact emergency services at once. Do not wait for a reply from us.</p>
        </section>

        <section><h2>4. Counselling and psychiatric care</h2>
          <ul>
            <li>Counselling is a supportive service. It is not a guaranteed cure for any condition and does not replace medical advice.</li>
            <li>Our counsellors do not prescribe, change or stop medication.</li>
            <li>Psychiatric consultation is medical care provided by an appropriately qualified psychiatrist, arranged directly or through a referral arrangement. Availability, location and fees are confirmed by the center.</li>
          </ul>
        </section>

        <section><h2>5. Fees and payment</h2>
          <p>Prices shown are in Kenya Shillings. Individual and family prices are per session. Group prices are suggested starting packages and may be adjusted for group size, duration, venue and requirements. Institutional programmes are priced by custom quotation. The final fee and payment arrangements are confirmed by the center before the service.</p>
        </section>

        <section><h2>6. Changes and cancellations</h2>
          <p>You may cancel an order that is still Pending Confirmation from your account. For confirmed or scheduled appointments, please contact the center as early as possible to reschedule or cancel. The center may need to reschedule an appointment and will contact you if so.</p>
        </section>

        <section><h2>7. Confidentiality and its limits</h2>
          <p>Counselling is confidential. This may be limited where there is a serious risk of harm to you or others, where a child or vulnerable person may be at risk, or where the law or a court requires disclosure. See our <Link to="/privacy" className="font-bold text-teal-700 underline">Privacy Policy</Link>.</p>
        </section>

        <section><h2>8. Your account</h2>
          <p>Keep your password private and give accurate information. You are responsible for activity on your account. Tell us if you suspect unauthorised access.</p>
        </section>

        <section><h2>9. Acceptable use</h2>
          <p>Do not misuse the website, submit false or abusive requests, or attempt to access other people&rsquo;s information.</p>
        </section>

        <section><h2>10. Changes to these terms</h2>
          <p>We may update these terms from time to time. The date at the top shows the latest version.</p>
        </section>

        <section><h2>11. Contact</h2>
          <p>{SITE.name}, {SITE.location}. Phone: {SITE.phones.map((p) => p.display).join(' or ')}.</p>
        </section>
      </div>
    </article>
  );
}
