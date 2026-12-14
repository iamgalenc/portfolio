import Desktop from "@/components/desktop/Desktop";
import { profile } from "@/lib/data";

export const metadata = { title: "centrinOS — Personal desktop", description: profile.shortIntro };

export default function Home() {
  return <Desktop />;
}
