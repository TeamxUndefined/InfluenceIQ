import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const Navbar = () => {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 rounded-md bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">IQ</span>
              </div>
              <span className="ml-2 text-lg font-semibold">InfluenceIQ</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <a className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive("/") 
                  ? "text-primary-700 bg-primary-50" 
                  : "text-neutral-700 hover:bg-neutral-100"
                } transition`}>
                  Home
                </a>
              </Link>
              <Link href="/dashboard">
                <a className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive("/dashboard") 
                  ? "text-primary-700 bg-primary-50" 
                  : "text-neutral-700 hover:bg-neutral-100"
                } transition`}>
                  Dashboard
                </a>
              </Link>
              <Link href="/about">
                <a className={`px-3 py-2 rounded-md text-sm font-medium ${
                  isActive("/about") 
                  ? "text-primary-700 bg-primary-50" 
                  : "text-neutral-700 hover:bg-neutral-100"
                } transition`}>
                  About
                </a>
              </Link>
              <Button size="sm" className="px-4">
                Get Started
              </Button>
            </div>
          </div>
          
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col space-y-4 mt-8">
                  <SheetClose asChild>
                    <Link href="/">
                      <a className={`px-3 py-2 rounded-md text-sm font-medium ${
                        isActive("/") 
                        ? "text-primary-700 bg-primary-50" 
                        : "text-neutral-700 hover:bg-neutral-100"
                      } transition`}>
                        Home
                      </a>
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/dashboard">
                      <a className={`px-3 py-2 rounded-md text-sm font-medium ${
                        isActive("/dashboard") 
                        ? "text-primary-700 bg-primary-50" 
                        : "text-neutral-700 hover:bg-neutral-100"
                      } transition`}>
                        Dashboard
                      </a>
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/about">
                      <a className={`px-3 py-2 rounded-md text-sm font-medium ${
                        isActive("/about") 
                        ? "text-primary-700 bg-primary-50" 
                        : "text-neutral-700 hover:bg-neutral-100"
                      } transition`}>
                        About
                      </a>
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button size="sm" className="px-4 w-full mt-4">
                      Get Started
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
