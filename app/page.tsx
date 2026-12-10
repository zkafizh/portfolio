import { IdentityStrip } from "@/components/identity-strip";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Currently } from "@/components/sections/currently";
import { Credentials } from "@/components/sections/credentials";
import { OpenSource } from "@/components/sections/open-source";
import { getGitHubDataset } from "@/lib/github/server";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Systems } from "@/components/sections/systems";

export const revalidate = 3600;

export default async function Home() {
  const github = await getGitHubDataset();
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <IdentityStrip dataset={github} />
        <SelectedWork />
        <About />
        <Currently />
        <Systems />
        <Credentials />
        <OpenSource dataset={github} />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
