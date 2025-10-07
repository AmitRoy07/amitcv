import Image from "next/image";
import Intro from "./components/intro/Intro";
import FAQ from "./components/faq/FAQ";
import { Skiper31 } from "./components/textScrollAnimation/TextScrollAnimation";

export default function Home() {
  return (
    <>
      <Intro />
      <FAQ />
      <Skiper31 />
    </>
  );
}
