import { Github, Linkedin, Mail, Instagram, Youtube } from "lucide-react";

export default function SocialSidebar() {
  const socialItems = [
    {
      icon: <Github size={22} />,
      label: "GitHub",
      link: "https://github.com/GayakwadVaishnavi/",
    },
    {
      icon: <Linkedin size={22} />,
      label: "LinkedIn",
      link: "https://linkedin.com/in/vaishnavi-gayakwad",
    },
    {
      icon: <Mail size={22} />,
      label: "Email",
      link: "mailto:gayakwadvaishnavi2003@gmail.com",
    },
    {
      icon: <Instagram size={22} />,
      label: "Instagram",
      link: "https://instagram.com/_vaishu__213",
    },
    {
      icon: <Youtube size={22} />,
      label: "YouTube",
      link: "https://www.youtube.com/@BookWisdomChannel", // <-- Replace with your channel link
    },
  ];

  return (
    <div className="fixed top-1/2 left-4 -translate-y-1/2 md:flex flex-col gap-4 hidden bg-white/10 backdrop-blur-md p-3 rounded-2xl shadow-lg z-50">
      {socialItems.map((item, index) => (
        <a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-xl hover:bg-white/20 transition-all duration-300 text-white"
          title={item.label}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
