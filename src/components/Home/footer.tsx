import { Separator } from "@/components/ui/separator";
import {
  DribbbleIcon,
  GithubIcon,
  TwitchIcon,
  TwitterIcon,
} from "lucide-react";
import { Link } from "react-router";


const footerLinks = [
  {
    title: "Overview",
    to: "#",
  },
  {
    title: "Features",
    to: "#",
  },
  {
    title: "Pricing",
    to: "#",
  },
  {
    title: "Careers",
    to: "#",
  },
  {
    title: "Help",
    to: "#",
  },
  {
    title: "Privacy",
    to: "#",
  },
];

const Footer = () => {
  return (
    <div className="flex flex-col p-3">
      <div className="grow bg-muted" />
      <footer className="border-t">
        <div className="max-w-(--breakpoint-xl) mx-auto">
          <div className="py-12 flex flex-col justify-start items-center">
            {/* Logo */}
            
              <h1 className="text-2xl font-bold">BOOK WORD</h1>
            

            <ul className="mt-6 flex items-center gap-4 flex-wrap">
              {footerLinks.map(({ title, to }) => (
                <li key={title}>
                  <Link
                    to={to}
                    className="font-bold hover:text-foreground"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Separator />
          <div className="py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
            {/* Copyright */}
            <span className="text-2xl text-shadow-cyan-950 font-bold">
              &copy; {new Date().getFullYear()}{" "}
              <Link to="/" target="_blank">
                Shadcn UI Blocks
              </Link>
              . All rights reserved.
            </span>

            <div className="flex items-center gap-5 text-2xl font-bold">
              <Link to="#" target="_blank">
                <TwitterIcon className="h-5 w-5" />
              </Link>
              <Link to="#" target="_blank">
                <DribbbleIcon className="h-5 w-5" />
              </Link>
              <Link to="#" target="_blank">
                <TwitchIcon className="h-5 w-5" />
              </Link>
              <Link to="#" target="_blank">
                <GithubIcon className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
