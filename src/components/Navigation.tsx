import { useState } from "react";
import { ChevronDown, Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import icoLogo from "@/assets/ico-logo.jpg";

interface SubMenuItem {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  href?: string;
  submenu?: {
    label: string;
    href: string;
    items?: SubMenuItem[];
  }[];
}

const menuItems: MenuItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  {
    label: "Chương trình du học",
    submenu: [
      { label: "Du học Hàn Quốc", href: "/du-hoc-han-quoc" },
      { label: "Du học Nhật Bản", href: "/du-hoc-nhat-ban" },
      { label: "Du học nghề Đức", href: "/du-hoc-duc" },
    ],
  },
  { label: "Thông tin tuyển sinh", href: "/thong-tin-tuyen-sinh" },
  { label: "Điểm đến du học", href: "/diem-den-du-hoc" },
  { label: "Cẩm nang", href: "/cam-nang" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Liên hệ", href: "/lien-he" },
];

const Navigation = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-card shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={icoLogo} alt="ICO Group" className="h-12 md:h-14" />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-6">
            {menuItems.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {item.href ? (
                  <Link
                    to={item.href}
                    className="flex items-center gap-1 font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="flex items-center gap-1 font-semibold text-foreground hover:text-primary transition-colors cursor-pointer">
                    {item.label}
                    {item.submenu && <ChevronDown className="h-4 w-4" />}
                  </span>
                )}

                {/* Dropdown */}
                {item.submenu && openMenu === item.label && (
                  <div className="absolute top-full left-0 pt-2">
                    <ul className="bg-card rounded-lg shadow-lg border border-border min-w-[220px] py-2 animate-fade-in z-50">
                      {item.submenu.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            to={sub.href}
                            className="block px-4 py-2.5 text-foreground hover:bg-muted hover:text-primary transition-colors"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}

            {/* Search */}
            <li className="relative">
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-32 focus:w-44 px-4 py-2 border border-border rounded-full text-sm transition-all duration-300 focus:border-primary focus:outline-none"
                />
                <Search className="absolute right-3 h-4 w-4 text-muted-foreground" />
              </div>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 animate-fade-in">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      to={item.href}
                      className="block py-2 font-semibold text-foreground hover:text-primary"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <div>
                      <span className="block py-2 font-semibold text-foreground">
                        {item.label}
                      </span>
                      {item.submenu && (
                        <ul className="pl-4 space-y-1">
                          {item.submenu.map((sub) => (
                            <li key={sub.label}>
                              <Link
                                to={sub.href}
                                className="block py-1.5 text-muted-foreground hover:text-primary"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
