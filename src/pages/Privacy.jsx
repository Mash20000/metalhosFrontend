import { Link } from 'react-router-dom';
import { SITE } from '../config/site';

export default function Privacy() {
  return (
    <article className="container-page max-w-3xl py-14 sm:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-2 text-4xl">Privacy Policy</h1>
      <p className="mt-2 text-sm text-ink-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed [&_h2]:mb-2 [&_h2]:text-2xl [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1">
        <p>{SITE.name} (&ldquo;the center&rdquo;, &ldquo;we&rdquo;) respects your privacy. This policy explains what information this website collects, why, and how we protect it. We aim to handle personal data in line with Kenya&rsquo;s Data Protection Act, 2019.</p>

        <section><h2>Information we collect</h2>
          <ul>
            <li><strong>Account details:</strong> your name, email, phone number and an encrypted (hashed) password.</li>
            <li><strong>Service requests:</strong> the service you choose, type of counselling, number of participants, preferred date, time and location, and any short note you add.</li>
            <li><strong>Messages and quotation requests:</strong> what you submit through the contact and institutional forms.</li>
          </ul>
          <p className="mt-2">We deliberately do <strong>not</strong> ask for detailed medical histories or deeply personal information on the website. Please do not include them in notes or messages. Those conversations belong in a counselling session.</p>
        </section>

        <section><h2>How we use it</h2>
          <ul>
            <li>To arrange, confirm and manage your appointments.</li>
            <li>To contact you about your request by phone, WhatsApp or email.</li>
            <li>To let you see your orders and update your account.</li>
            <li>To keep the website secure and prevent misuse.</li>
          </ul>
          <p className="mt-2">We do not sell your information or use it for advertising.</p>
        </section>

        <section><h2>WhatsApp</h2>
          <p>When you submit a request, the website opens WhatsApp with a prefilled message. That message is only sent when <em>you</em> press Send. Messages you send on WhatsApp are handled by WhatsApp under its own terms and privacy policy.</p>
        </section>

        <section><h2>Who can see your information</h2>
          <p>Only authorised center staff can see requests and contact details, and only as needed to serve you. You can see only your own orders and profile. We share information with others only where you ask us to (for example a referral), where the law requires it, or to protect someone from serious harm.</p>
        </section>

        <section><h2>How we protect it</h2>
          <ul>
            <li>Passwords are hashed and never stored in plain text.</li>
            <li>Access is controlled by secure login and role-based permissions.</li>
            <li>Connections to the site should be encrypted (HTTPS) and public forms are rate-limited against abuse.</li>
          </ul>
          <p className="mt-2">No online system is perfectly secure, but we take reasonable steps to protect your data.</p>
        </section>

        <section><h2>Your choices and rights</h2>
          <p>You may update your profile in your account, ask to see the information we hold about you, ask us to correct it, or ask us to delete it where the law allows. Contact us on {SITE.phones.map((p) => p.display).join(' or ')}.</p>
        </section>

        <section><h2>Confidentiality and its limits</h2>
          <p>What you share in counselling is private. Confidentiality may have to be broken in limited situations: where there is a serious risk of harm to you or to others, where a child or vulnerable person may be at risk of abuse, or where a court or the law requires disclosure. We will explain this to you and, where possible, discuss it with you first. See also our <Link to="/terms" className="font-bold text-teal-700 underline">Terms and Conditions</Link>.</p>
        </section>

        <section><h2>Cookies and storage</h2>
          <p>The site stores a login token in your browser so you stay signed in. It is removed when you log out. We do not use advertising trackers.</p>
        </section>

        <section><h2>Contact</h2>
          <p>Questions about this policy? Contact {SITE.name}, {SITE.location}, on {SITE.phones.map((p) => p.display).join(' or ')}.</p>
        </section>

      </div>
    </article>
  );
}
