function MapSection() {
  return (
    <>
      {/* ================= MAP SECTION ================= */}
      <section className="w-full mt-0 md:mt-8">
        <div className="w-full h-[300px] md:h-[500px] overflow-hidden">
          <iframe
            title="PSPN Automation Location"
            src="https://maps.google.com/maps?q=483,%202,%20Shyam%20Nagar%20Rd,%20Bangur%20Avenue,%20Block%20D,%20Dum%20Dum%20Park,%20Baguiati,%20South%20Dumdum,%20West%20Bengal%20700055&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ pointerEvents: "none" }}
          />
        </div>
      </section>
    </>
  );
}

export default MapSection;
