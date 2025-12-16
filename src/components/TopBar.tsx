import { Phone } from "lucide-react";

const TopBar = () => {
  return (
    <div className="w-full bg-primary py-3 px-4">
      <div className="container mx-auto flex items-center justify-center gap-4 text-primary-foreground">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Phone className="h-5 w-5" />
          <span>Hotline: 0822.314.555</span>
        </div>
        <a
          href="#dangky"
          className="ml-4 font-bold text-accent hover:underline transition-colors"
        >
          Đăng ký tìm hiểu
        </a>
      </div>
    </div>
  );
};

export default TopBar;
