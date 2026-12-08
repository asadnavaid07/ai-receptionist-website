import { Link } from "wouter";
import PublicPageLayout from "@/components/public-page-layout";

const H2 = "text-xl font-bold mt-10 mb-3";
const P = "text-muted-foreground leading-relaxed mb-3";
const LI = "text-muted-foreground leading-relaxed mb-1.5";
const A = "text-red-600 underline";

export default function ZoomIntegrationPage() {
  return (
    <PublicPageLayout
      title="Callacy Zoom App – Setup & Support"
      description="How to add, use and remove the Callacy Zoom app: connect your Zoom account, book demo meetings, and disconnect."
    >
      <section aria-label="Callacy Zoom app documentation" className="px-4 py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold md:text-4xl">Callacy Zoom app</h1>
          <p className={`${P} mt-4`}>
            The Callacy Zoom app lets Callacy partners book product demo meetings. When a partner books a demo for a prospect, the app
            creates a scheduled Zoom meeting on the partner's own Zoom account, and the prospect receives the join link by email.
          </p>

          <h2 className={H2}>What the app can do</h2>
          <ul className="list-disc pl-5">
            <li className={LI}>Create a scheduled Zoom meeting on your account when you book a demo in Callacy.</li>
            <li className={LI}>Delete a meeting it created if the demo is cancelled.</li>
            <li className={LI}>Read your Zoom name and email address once, when you connect, to show which account is linked.</li>
          </ul>
          <p className={P}>It does not read your recordings, chats, contacts, calendar or other meetings.</p>

          <h2 className={H2}>Add the app (connect Zoom)</h2>
          <ol className="list-decimal pl-5">
            <li className={LI}>Sign in to the Callacy partner portal at <a className={A} href="https://affiliate.callacy.com">affiliate.callacy.com</a>.</li>
            <li className={LI}>Open <b>Settings</b> and find the <b>Zoom</b> card.</li>
            <li className={LI}>Click <b>Connect Zoom</b>. Zoom opens and asks you to sign in.</li>
            <li className={LI}>Review the permissions, tick the consent checkbox and click <b>Allow</b>.</li>
            <li className={LI}>You return to Callacy and the card shows your connected Zoom email.</li>
          </ol>

          <h2 className={H2}>Use the app</h2>
          <ol className="list-decimal pl-5">
            <li className={LI}>In the partner portal, choose <b>Book Demo Meeting</b> for a prospect (from the dialer or call history).</li>
            <li className={LI}>Pick a time zone, a day and a free 15-minute slot, and enter the prospect's name and email.</li>
            <li className={LI}>Confirm. Callacy creates the Zoom meeting on your account and emails the prospect the join link and details.</li>
            <li className={LI}>The meeting appears in your Callacy calendar and in your Zoom meetings list.</li>
          </ol>

          <h2 className={H2}>Remove the app (disconnect Zoom)</h2>
          <p className={P}>You can remove access either way:</p>
          <ul className="list-disc pl-5">
            <li className={LI}>In Callacy: <b>Settings → Zoom → Disconnect</b>. This revokes the connection at Zoom and deletes the stored tokens.</li>
            <li className={LI}>In Zoom: open the Zoom App Marketplace, go to <b>Manage → Added Apps</b>, find Callacy and click <b>Uninstall</b>.</li>
          </ul>
          <p className={P}>Meetings already created stay on your Zoom account until you delete them.</p>

          <h2 className={H2}>Your data</h2>
          <p className={P}>
            OAuth tokens are stored encrypted and used only to create and delete the meetings you book. See our{" "}
            <Link className={A} href="/privacy">Privacy Policy</Link> and <Link className={A} href="/terms">Terms of Service</Link>.
          </p>

          <h2 className={H2}>Support</h2>
          <p className={P}>
            Email <a className={A} href="mailto:support@callacy.com">support@callacy.com</a> or use our{" "}
            <Link className={A} href="/contact-us">contact page</Link>.
          </p>
        </div>
      </section>
    </PublicPageLayout>
  );
}
