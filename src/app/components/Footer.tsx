import { underlineClass } from "@/lib/utils";

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-faint pt-6 pb-2">
      <p className="text-[13px] text-muted">
        Made by Harshith Annabathula with Next.js. View the source code on{" "}
        <a
          href="https://github.com/HAnnabathula23/harshithannabathula"
          target="_blank"
          rel="noopener noreferrer"
          className={underlineClass}
        >
          GitHub
        </a>
        .
      </p>
    </footer>
  );
};

export default Footer;
