import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
export const metadata = { title: 'Privacy policy' };
export default function Privacy() {
  return (<><PageHero tag="Legal" title="Privacy policy">How we handle your information.</PageHero>
    <div className="wrap read">
      <p className="demo">Draft for review by the church before launch</p>
      <h2>Who we are</h2>
      <p>This website belongs to {site.name}, {site.address}.</p>
      <h2>What we collect</h2>
      <p>We only collect what you choose to send us through the forms on this site: your name, email address, phone number and your message, new-visitor details or prayer request. The site does not have accounts or logins yet.</p>
      <h2>How we use it</h2>
      <p>We use it to reply to you, to welcome you, and to pray with you. Your message is sent to the church team by email. We do not sell your information or share it for advertising.</p>
      <h2>Videos and links</h2>
      <p>Our services are shown through YouTube. When you press play, YouTube may collect information according to its own policy. We use YouTube privacy-enhanced mode for embedded videos.</p>
      <h2>Hosting</h2>
      <p>The site is hosted by Vercel, which keeps ordinary server records such as visit times and technical details needed to run the site securely.</p>
      <h2>Giving</h2>
      <p>This site does not store bank or card details. If card payments are offered in future, they will be handled by a payment provider and not stored by us.</p>
      <h2>Your choices</h2>
      <p>You may ask us to correct or delete information you have sent us. Contact us through the Contact page or by phone on {site.phone}.</p>
      <h2>Changes</h2>
      <p>We may update this page from time to time. The latest version is always on this page.</p>
    </div></>);
}