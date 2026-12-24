import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="ph-footer">
      <div className="ph-wrap ph-footer-inner">
        <div>
          <p className="ph-footer-brand">{profile.name}</p>
          <p className="ph-footer-note">
            Software, systems, and the occasional moving image.
          </p>
        </div>
        <div className="ph-footer-col">
          <p className="ph-label">Colophon</p>
          <p>
            Portfolio V3: 55% Editorial Developer, 40% Engineering Showcase,
            5% Experimental Minimalism. Set in Newsreader, Geist, and Geist
            Mono. Built with Next.js.
          </p>
        </div>
        <div className="ph-footer-col">
          <p className="ph-label">Elsewhere</p>
          <p>
            <Link href="/projects" prefetch={false}>
              Projects
            </Link>
            {" · "}
            <Link href="/credentials" prefetch={false}>
              Credentials
            </Link>
            {" · "}
            <Link href="/github" prefetch={false}>
              GitHub
            </Link>
            {" · "}
            <Link href="/resume" prefetch={false}>
              Resume
            </Link>
          </p>
          <p>
            {profile.location} · UTC+7
            <br />© 2026 {profile.shortName}
          </p>
        </div>
      </div>
    </footer>
  );
}
