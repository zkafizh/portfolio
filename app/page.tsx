import { IdentityStrip } from "@/components/identity-strip";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Currently } from "@/components/sections/currently";
import { Credentials } from "@/components/sections/credentials";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Systems } from "@/components/sections/systems";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <IdentityStrip />
        <SelectedWork />
        <About />
        <Currently />
        <Systems />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
