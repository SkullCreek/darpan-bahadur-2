import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface dark:bg-background px-margin-desktop py-section-gap w-full flex flex-col items-center">
      <div className="bg-gradient-to-r from-transparent via-outline-variant to-transparent h-[1px] mb-8 w-full max-w-4xl"></div>
      <div className="font-display-lg text-headline-md text-primary dark:text-on-background mb-8">PREMIER</div>
      <div className="flex space-x-gutter mb-8">
        <Link className="text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors duration-300 interactive cursor-none" href="#">Instagram</Link>
        <Link className="text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors duration-300 interactive cursor-none" href="#">LinkedIn</Link>
        <Link className="text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors duration-300 interactive cursor-none" href="#">Twitter</Link>
        <Link className="text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors duration-300 interactive cursor-none" href="#">Vimeo</Link>
      </div>
      <div className="text-label-caps text-on-surface-variant dark:text-on-surface-variant">© 2024 PREMIER ARCHIVE. ALL RIGHTS RESERVED.</div>
    </footer>
  );
}
