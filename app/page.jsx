import Navbar from "../components/Navbar";

const stats = [
  { value: "2013", label: "Established" },
  { value: "10+", label: "Years Experience" },
  { value: "AI", label: "First Approach" },
  { value: "24/7", label: "Business Support" }
];

const services = [
  {
    title: "Artificial Intelligence Solutions",
    desc: "Custom AI applications, LLMs, RAG-based systems, computer vision, analytics, and AI automation.",
    icon: "🤖"
  },
  {
    title: "Document Intelligence",
    desc: "AI-powered document processing, data extraction, validation, classification, and workflow automation.",
    icon: "📄"
  },
  {
    title: "Web & Software Development",
    desc: "Modern, scalable, responsive, and secure software solutions for enterprise and government clients.",
    icon: "💻"
  },
  {
    title: "Customer Support & BPO",
    desc: "Reliable customer support, back-office operations, KPO, BPO, and outsourcing services.",
    icon: "🎧"
  },
  {
    title: "Digital Marketing",
    desc: "Performance-focused digital marketing, campaign management, content support, and growth services.",
    icon: "📈"
  },
  {
    title: "Virtual Assistance",
    desc: "Remote assistance, operational support, admin tasks, and business process management.",
    icon: "🧑‍💼"
  }
];

const capabilities = [
  "Artificial Intelligence",
  "Large Language Models",
  "Retrieval-Augmented Generation",
  "GPU Server Infrastructure",
  "Computer Vision",
  "Data Analytics",
  "Automation Workflows",
  "API Integration",
  "Secure Cloud Solutions",
  "Web Application Development"
];

const certifications = [
  { name: "ISO 27001:2022", status: "Completed" },
  { name: "SOC 2", status: "Completed" },
  { name: "HIPAA", status: "Completed" },
  { name: "GDPR", status: "Completed" },
  { name: "DPDP", status: "In Progress" },
  { name: "NASSCOM, FICCI & DSCI", status: "Registered" }
];

const whyChoose = [
  "AI-first technology approach",
  "Scalable and cost-effective solutions",
  "Strong compliance and data privacy focus",
  "Government and enterprise project experience",
  "End-to-end software and outsourcing support",
  "Skilled human expertise with advanced technology"
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50">
      <Navbar />

      <section id="home" className="section-padding relative pt-32 lg:pt-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.16),transparent_35%),radial-gradient(circle_at_top_right,rgba(6,182,212,0.14),transparent_35%)]" />
        <div className="container-width grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-5 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              Predusk Technology Pvt. Ltd. · ProcessVenue · Predusk AI
            </span>
            <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Empowering Businesses with <span className="gradient-text">AI, Automation</span> & Scalable Technology Solutions
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Predusk Technology Pvt. Ltd. delivers AI-powered software development, automation,
              document intelligence, and outsourcing solutions for government and enterprise clients.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#services"
                className="rounded-full bg-blue-600 px-8 py-4 text-center text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition hover:bg-blue-700"
              >
                Explore Services
              </a>
              <a
                href="#contact"
                className="rounded-full border border-slate-300 bg-white px-8 py-4 text-center text-sm font-bold text-slate-900 transition hover:border-blue-500 hover:text-blue-600"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-2xl font-black text-slate-950">{item.value}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-200 blur-3xl" />
            <div className="absolute -bottom-10 -right-8 h-40 w-40 rounded-full bg-cyan-200 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white bg-white p-6 shadow-soft">
              <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="mt-8 rounded-2xl bg-white/10 p-5">
                  <p className="text-sm text-slate-300">AI Workflow</p>
                  <h3 className="mt-2 text-2xl font-black">Document Intelligence Engine</h3>
                  <div className="mt-6 space-y-4">
                    {["Upload Documents", "Extract Data", "Validate Records", "Automate Decisions"].map((step, index) => (
                      <div key={step} className="flex items-center gap-4 rounded-xl bg-white/10 p-4">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500 text-sm font-black">
                          {index + 1}
                        </span>
                        <span className="font-semibold">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-blue-500 p-5">
                    <p className="text-3xl font-black">98%</p>
                    <p className="mt-1 text-sm text-blue-50">Accuracy Focus</p>
                  </div>
                  <div className="rounded-2xl bg-cyan-500 p-5">
                    <p className="text-3xl font-black">AI</p>
                    <p className="mt-1 text-sm text-cyan-50">Powered System</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-padding py-24">
        <div className="container-width grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">About Company</p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">Technology, AI & Outsourcing Partner</h2>
            <p className="mt-5 leading-8 text-slate-300">
              Headquartered in Jaipur, Predusk helps organizations improve operational efficiency,
              enhance decision-making, reduce costs, and scale through human expertise and advanced technologies.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-black text-slate-950 sm:text-4xl">About Predusk Technology Pvt. Ltd.</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Predusk Technology Pvt. Ltd. is a technology, AI, and outsourcing company established on
              7 November 2013. The company provides scalable, cost-effective, and high-quality solutions
              to government and enterprise clients.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              The company specializes in Artificial Intelligence, document intelligence, automation,
              customer support, back-office operations, finance, digital marketing, virtual assistance,
              and AI/ML data services.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-black text-slate-950">Predusk AI</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  AI infrastructure, GPU servers, LLMs, RAG, computer vision, analytics, and custom AI applications.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-black text-slate-950">ProcessVenue</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Outsourcing, process automation, customer support, back-office, finance, and virtual assistance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-padding bg-white py-24">
        <div className="container-width">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-600">Services</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-5xl">Our Core Services</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Predusk delivers modern technology, AI, automation, and outsourcing solutions to help businesses scale faster.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-[1.7rem] border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-soft"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl transition group-hover:bg-blue-600">
                  <span className="group-hover:scale-110 transition">{service.icon}</span>
                </div>
                <h3 className="mt-6 text-xl font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding py-24">
        <div className="container-width grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-600">Capabilities</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl">Technology & AI Capabilities</h2>
            <p className="mt-5 leading-8 text-slate-600">
              From enterprise web applications to AI automation, Predusk builds secure and scalable solutions using modern technologies.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {capabilities.map((item) => (
              <span key={item} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="section-padding bg-slate-950 py-24 text-white">
        <div className="container-width">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-300">Security & Trust</p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">Certifications & Compliance</h2>
            <p className="mt-5 leading-8 text-slate-300">
              Predusk maintains a strong focus on information security, compliance, and data privacy.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((item) => (
              <div key={item.name} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">✓</div>
                <h3 className="text-xl font-black">{item.name}</h3>
                <p className="mt-2 text-sm font-semibold text-cyan-200">{item.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white py-24">
        <div className="container-width grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-600">Why Choose Us</p>
            <h2 className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl">Why Businesses Choose Predusk</h2>
            <p className="mt-5 leading-8 text-slate-600">
              Predusk combines technology, security, process knowledge, and skilled teams to deliver end-to-end business solutions.
            </p>
          </div>
          <div className="grid gap-4">
            {whyChoose.map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">✓</span>
                <p className="font-bold text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding py-24">
        <div className="container-width overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-slate-950 p-8 text-white shadow-soft sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-200">Contact</p>
              <h2 className="mt-4 text-3xl font-black sm:text-5xl">Let’s Build Smarter Business Solutions Together</h2>
              <p className="mt-5 max-w-2xl leading-8 text-blue-50">
                Connect with Predusk Technology Pvt. Ltd. to explore AI-powered software development,
                automation, outsourcing, and enterprise technology solutions.
              </p>
              <div className="mt-8 flex flex-col gap-4 text-sm font-semibold text-blue-50">
                <p>📍 130, New Sanganer Road, Shiv Colony, Ram Nagar, Sodala, Jaipur, Rajasthan, 302019</p>
                <p>🌐 predusk.ai</p>
                <p>🌐 processvenue.com</p>
              </div>
            </div>

            <form className="rounded-[1.5rem] bg-white p-6 text-slate-950 shadow-2xl">
              <div className="grid gap-4">
                <input className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500" type="text" placeholder="Your Name" />
                <input className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500" type="email" placeholder="Email Address" />
                <input className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500" type="text" placeholder="Company Name" />
                <textarea className="min-h-32 rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-blue-500" placeholder="Tell us about your requirement" />
                <button type="button" className="rounded-xl bg-blue-600 px-6 py-4 font-black text-white transition hover:bg-blue-700">
                  Submit Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="section-padding border-t border-slate-200 bg-white py-8">
        <div className="container-width flex flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="text-sm font-semibold text-slate-500">© 2026 Predusk Technology Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-5 text-sm font-bold text-slate-600">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
