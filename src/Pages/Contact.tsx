import Breadcrumb from "@/Global/Breadcrumb";
import contactBg from "../assets/contactBg.png";
import ContactMessageSection from "@/Components/Contact/ContactMessageSection";
import MapSection from "@/Components/Contact/MapSection";

function Contact() {
  return (
    <div className="bg-slate-50 pb-4 md:pb-4">
      <section className="w-full pt-2 md:pt-4">
        <div className="max-w-[1920px] mx-auto px-4 md:px-8 space-y-4 md:space-y-10">
          <Breadcrumb
            title="Contact"
            subtitle="We Care For You"
            bgImage={contactBg}
            textAlign="left"
          />
          <ContactMessageSection />
        </div>
      </section>
      <MapSection />
    </div>
  );
}

export default Contact;
