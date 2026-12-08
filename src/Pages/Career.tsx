import Breadcrumb from "@/Global/Breadcrumb";
import careerBg from "../assets/careerBg.png";
import CareerFormSection from "@/Components/Career/CareerFormSection";

function Career() {
  return (
    <section className="w-full bg-slate-50 py-2 md:py-4">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 space-y-4 md:space-y-10">
        <Breadcrumb
          title="Career"
          subtitle="We Care For You"
          bgImage={careerBg}
          textAlign="left"
        />
        <CareerFormSection />
      </div>
    </section>
  );
}

export default Career;
