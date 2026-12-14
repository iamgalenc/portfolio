import { Github, Linkedin, Mail, Notebook } from "lucide-react";
import { profile } from "@/lib/data";

const contacts = [
  { label: profile.email, href: profile.emailUrl, Icon: Mail },
  { label: profile.github, href: profile.githubUrl, Icon: Github },
  { label: "Kaggle / Galen", href: profile.kaggleUrl, Icon: Notebook },
  { label: "LinkedIn / Galen Centrino", href: profile.linkedinUrl, Icon: Linkedin },
];

export default function ContactApp() {
  return (
    <div className="desk-contact pane">
      <h2>Contact.</h2>
      <p>I’m open to internships and freelance video projects.</p>
      <ul>{contacts.map(({ label, href, Icon }) => (
        <li key={href}><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          <Icon size={17} strokeWidth={1.6} /><span>{label}</span>
        </a></li>
      ))}</ul>
    </div>
  );
}
