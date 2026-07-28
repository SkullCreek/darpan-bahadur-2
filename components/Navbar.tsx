import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-margin-desktop py-unit z-50 bg-surface/80 dark:bg-background/80 backdrop-blur-md">
      <Link className="font-display-lg text-headline-md tracking-tighter text-primary dark:text-on-background interactive" href="/">
        PREMIER
      </Link>
      <div className="hidden md:flex space-x-gutter">
        <Link className="text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-on-background transition-colors duration-300 cursor-none interactive" href="/work">Work</Link>
        <Link className="text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-on-background transition-colors duration-300 cursor-none interactive" href="/about">About</Link>
        <Link className="text-label-caps text-on-surface-variant dark:text-on-surface-variant hover:text-primary dark:hover:text-on-background transition-colors duration-300 cursor-none interactive" href="/contact">Contact</Link>
      </div>
      <Link href="/contact" className="bg-primary text-on-primary text-label-caps px-6 py-3 rounded interactive hover:bg-secondary transition-colors inline-block text-center flex items-center justify-center">
        Connect
      </Link>
    </nav>
  );
}
