export default function Contact() {
  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section-gap reveal-up">
        <div className="md:col-span-10 md:col-start-2 text-center md:text-left">
          <h1 className="text-display-lg-mobile md:text-display-2xl text-primary mb-8 leading-none">Let's build<br/>something<br/><span className="italic font-light text-secondary">together.</span></h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl md:ml-auto">
            We partner with ambitious brands to create digital experiences that define categories. Drop us a line, and let's start a conversation.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter md:gap-x-16 lg:gap-x-24 mb-section-gap">
        <div className="md:col-span-4 md:col-start-2 flex flex-col gap-12 reveal-up delay-100">
          <div>
            <h3 className="text-label-caps text-outline mb-4">INQUIRIES</h3>
            <a className="text-body-lg text-primary hover:text-secondary transition-colors inline-flex items-center gap-2 interactive" href="mailto:hello@premierarchive.com">
              hello@premierarchive.com
            </a>
          </div>
          <div>
            <h3 className="text-label-caps text-outline mb-4">PHONE</h3>
            <a className="text-body-lg text-primary hover:text-secondary transition-colors inline-block interactive" href="tel:+18005550199">+1 (800) 555-0199</a>
          </div>
          <div>
            <h3 className="text-label-caps text-outline mb-4">HEADQUARTERS</h3>
            <p className="text-body-lg text-primary">
              1200 Avenue of the Americas<br/>
              Floor 42<br/>
              New York, NY 10036
            </p>
          </div>
          <div className="pt-8 border-t border-outline-variant">
            <h3 className="text-label-caps text-outline mb-6">SOCIAL</h3>
            <div className="flex gap-6">
              <a className="text-body-md text-primary hover:text-secondary transition-colors interactive" href="#">Instagram</a>
              <a className="text-body-md text-primary hover:text-secondary transition-colors interactive" href="#">LinkedIn</a>
              <a className="text-body-md text-primary hover:text-secondary transition-colors interactive" href="#">Twitter</a>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 mt-16 md:mt-0 reveal-up delay-200">
          <form className="flex flex-col gap-8 relative">
            <div className="relative pt-6">
              <input className="w-full bg-transparent border-none border-b-2 border-primary py-4 font-body-md text-body-lg text-on-background focus:outline-none focus:border-secondary transition-colors interactive peer placeholder-transparent" id="name" placeholder="Name" type="text"/>
              <label className="absolute left-0 top-0 text-label-caps text-on-surface-variant transition-all peer-placeholder-shown:top-8 peer-placeholder-shown:text-body-md peer-placeholder-shown:text-on-surface-variant peer-focus:top-0 peer-focus:text-label-caps peer-focus:text-secondary" htmlFor="name">NAME</label>
            </div>
            <div className="relative pt-6">
              <input className="w-full bg-transparent border-none border-b-2 border-primary py-4 font-body-md text-body-lg text-on-background focus:outline-none focus:border-secondary transition-colors interactive peer placeholder-transparent" id="email" placeholder="Email" type="email"/>
              <label className="absolute left-0 top-0 text-label-caps text-on-surface-variant transition-all peer-placeholder-shown:top-8 peer-placeholder-shown:text-body-md peer-placeholder-shown:text-on-surface-variant peer-focus:top-0 peer-focus:text-label-caps peer-focus:text-secondary" htmlFor="email">EMAIL</label>
            </div>
            <div className="relative pt-6">
              <input className="w-full bg-transparent border-none border-b-2 border-primary py-4 font-body-md text-body-lg text-on-background focus:outline-none focus:border-secondary transition-colors interactive peer placeholder-transparent" id="company" placeholder="Company" type="text"/>
              <label className="absolute left-0 top-0 text-label-caps text-on-surface-variant transition-all peer-placeholder-shown:top-8 peer-placeholder-shown:text-body-md peer-placeholder-shown:text-on-surface-variant peer-focus:top-0 peer-focus:text-label-caps peer-focus:text-secondary" htmlFor="company">COMPANY (OPTIONAL)</label>
            </div>
            <div className="relative pt-6">
              <textarea className="w-full bg-transparent border-none border-b-2 border-primary py-4 font-body-md text-body-lg text-on-background focus:outline-none focus:border-secondary transition-colors interactive peer resize-none placeholder-transparent" id="message" placeholder="Message" rows={4}></textarea>
              <label className="absolute left-0 top-0 text-label-caps text-on-surface-variant transition-all peer-placeholder-shown:top-8 peer-placeholder-shown:text-body-md peer-placeholder-shown:text-on-surface-variant peer-focus:top-0 peer-focus:text-label-caps peer-focus:text-secondary" htmlFor="message">PROJECT DETAILS</label>
            </div>
            <div className="mt-8 flex justify-end">
              <button className="bg-primary text-on-primary px-12 py-6 font-label-caps text-label-caps interactive hover:tracking-widest transition-all duration-300" type="button">
                SUBMIT INQUIRY
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
