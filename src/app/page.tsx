import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Bridal } from "@/components/sections/Bridal";
import { Membership } from "@/components/sections/Membership";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Bridal />
      <Membership />
    </>
  );
}
