import { Link } from "react-router-dom";
import Logo from "./Logo";
import { FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
const Header = () => {
  return (
    <div
      className="w-full flex
     items-center justify-around border-b-1
      bg-black/60 backdrop-blur-sm border-b-white/20 "
    >
      <div>
        <Logo />
      </div>
      <nav className="flex items-center justify-center">
        <Link
          target="_blank"
          to="https://github.com/MuhammedZeki"
          className="text-white/80 links   hover:text-white cursor-pointer transition-colors"
        >
          <FaGithub className="size-6" />
        </Link>
        <a
          href="mailto:muhammed.codes@gmail.com?subject=İş%20Teklifi&body=Merhaba%20Muhammed%2C%20..."
          className="text-white/80 links   hover:text-white cursor-pointer transition-colors"
        >
          <MdEmail className="size-6" />
        </a>
        <Link
          target="_blank"
          to="https://www.linkedin.com/in/muhammedzeki/"
          className="text-white/80 links hover:text-white  cursor-pointer transition-colors"
        >
          <FaLinkedin className="size-6" />
        </Link>
        <Link
          target="_blank"
          to="https://www.instagram.com/muhammedzeki__/"
          className="text-white/80  links hover:text-white  cursor-pointer transition-colors"
        >
          <FaInstagram className="size-6" />
        </Link>
      </nav>
    </div>
  );
};

export default Header;
