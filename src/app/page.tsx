import { Footer } from "@/app/layouts/Footer";
import { Navbar } from "@/app/layouts/Navbar";
import { ContactSection } from "./components/Quotation/ContactSection"

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      {/* Page sections go here; flex-1 keeps the footer at the bottom. */}
      <main className="flex-1" />
    

      <ContactSection />


        <Footer />
    </div>
  );
}
