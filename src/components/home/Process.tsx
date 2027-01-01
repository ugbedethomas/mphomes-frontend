const steps = [
  { title: "Discover a Property", description: "Review property details, plot sizes, prices and location information." },
  { title: "Contact MP Homes", description: "Reach us on WhatsApp or submit an enquiry form." },
  { title: "Arrange an Inspection", description: "Request a site inspection; appointment is confirmed by our team." },
  { title: "Carry Out Your Due Diligence", description: "Independently verify title, survey and transaction documents." },
  { title: "Discuss Next Steps", description: "Review approved terms and documentation with an MP Homes representative." },
];

export default function Process() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            A Clearer Way to Explore Property.
          </h2>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-neutral bg-neutral/40 p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">
                {index + 1}
              </span>
              <h3 className="mt-4 font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-body">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}