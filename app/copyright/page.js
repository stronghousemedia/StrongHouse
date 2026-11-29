import PageHero from '@/components/PageHero';
import { site } from '@/lib/content';
export const metadata = { title: 'Copyright and permissions' };
export default function Copyright() {
  return (<><PageHero tag="Legal" title="Copyright and permissions">How our content may be shared.</PageHero>
    <div className="wrap read">
      <p className="demo">Draft for review by the church before launch</p>
      <h2>Our content</h2>
      <p>The text, logos, photographs and recordings on this site belong to {site.name} unless stated otherwise. All rights are reserved.</p>
      <h2>Sharing our teachings</h2>
      <p>You are welcome to share links to our sermons and articles. You may share a teaching in full and unedited for personal or church use, with credit to {site.name}. Please do not sell it, edit it, or present it as your own.</p>
      <h2>Other uses</h2>
      <p>For any other use, such as printing, translating, broadcasting or publishing, please ask for permission first through our Contact page or on {site.phone}.</p>
      <h2>Scripture and third-party material</h2>
      <p>Scripture quotations remain the property of their publishers. Names and logos of programs and other organisations belong to their owners.</p>
    </div></>);
}