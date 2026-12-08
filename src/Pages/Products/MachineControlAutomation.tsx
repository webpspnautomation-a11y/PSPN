import { MachineControlAndProcessAutomation } from "@/Components/data/machineControlData";
import EnquiryModal from "@/Components/Products/EnquiryModal";
import ProductSection from "@/Components/Products/ProductSection";
import Breadcrumb from "@/Global/Breadcrumb";
import { useState } from "react";

const IndicatorsAndAlarmUnit = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleEnquireClick = (productName: string) => {
    setSelectedProduct(productName);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <section className="w-full bg-slate-50 py-2 md:py-4">
      <div className="max-w-[1920px] mx-auto px-4 md:px-8 space-y-4 md:space-y-10">
        <Breadcrumb
          title="Machine Control & Process Automation"
          subtitle="We Care For You"
          textAlign="right"
        />

        {/* <ProductDatasheets pdfList={pdfList} /> */}
        <ProductSection
          // title="POSITION TRANSDUCERS (CONTACT TYPE) "
          // subtitle="Explore our comprehensive collection of high-quality transducers"
          products={MachineControlAndProcessAutomation}
          onEnquireClick={handleEnquireClick}
          //   layout="flex-centered"
        />
        <EnquiryModal
          isOpen={isModalOpen}
          onClose={closeModal}
          productName={selectedProduct}
        />
      </div>
    </section>
  );
};

export default IndicatorsAndAlarmUnit;
