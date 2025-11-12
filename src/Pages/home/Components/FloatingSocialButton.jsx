import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Icon } from "@iconify/react";
export default function FloatingSocialButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden fixed bottom-6 right-4 flex flex-col items-end gap-3 z-50">
      {open && (
        <div className="flex flex-col items-end gap-4 mb-2 text-white bg-white/10 px-3 py-4 rounded-lg">
          <a
            href="https://github.com/GayakwadVaishnavi/"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={20} className="text-[] cursor-pointer" />
          </a>
          <a
            href="https://linkedin.com/in/vaishnavi-gayakwad"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={20} className="cursor-pointer" />
          </a>
          <a href="mailto:gayakwadvaishnavi2003@gmail.com">
            <Mail size={20} className="cursor-pointer" />
          </a>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="bg-[#7127BA] text-white p-3 rounded-full shadow-lg"
      >
        <Icon
          icon={open ? "mdi:close" : "mdi:share-variant"}
          className="w-6 h-6"
        />
      </button>
    </div>
  );
}
