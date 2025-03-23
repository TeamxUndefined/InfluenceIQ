import { Link } from "wouter";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-neutral-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-md bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">IQ</span>
            </div>
            <span className="ml-2 text-lg font-semibold">InfluenceIQ</span>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-center text-base text-neutral-500">
              &copy; {currentYear} InfluenceIQ. All rights reserved.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-neutral-200 pt-8 md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            <a href="#" className="text-neutral-400 hover:text-neutral-500">
              <span className="sr-only">Twitter</span>
              <i className="ri-twitter-x-fill text-xl"></i>
            </a>
            <a href="#" className="text-neutral-400 hover:text-neutral-500">
              <span className="sr-only">LinkedIn</span>
              <i className="ri-linkedin-fill text-xl"></i>
            </a>
            <a href="#" className="text-neutral-400 hover:text-neutral-500">
              <span className="sr-only">GitHub</span>
              <i className="ri-github-fill text-xl"></i>
            </a>
          </div>
          <nav className="mt-4 flex flex-wrap justify-center space-x-6 md:mt-0 md:order-1">
            <Link href="/terms">
              <a className="text-sm text-neutral-500 hover:text-neutral-900">Terms</a>
            </Link>
            <Link href="/privacy">
              <a className="text-sm text-neutral-500 hover:text-neutral-900">Privacy</a>
            </Link>
            <Link href="/cookies">
              <a className="text-sm text-neutral-500 hover:text-neutral-900">Cookies</a>
            </Link>
            <Link href="/contact">
              <a className="text-sm text-neutral-500 hover:text-neutral-900">Contact</a>
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
