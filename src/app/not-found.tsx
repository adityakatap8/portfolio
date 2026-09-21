import Link from "next/link";
import { Arrow } from "@/components/ui";
export default function NotFound() {
  return <main id="main" className="container not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This route ends here.</h1><p>The portfolio and project case studies are a good place to continue.</p><Link href="/" className="button button-primary">Back to the portfolio <Arrow /></Link></main>;
}
