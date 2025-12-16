import { MapPin, Phone, Globe, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">CÔNG TY CỔ PHẦN NHÂN LỰC QUỐC TẾ ICO</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-accent" />
                <p>
                  <span className="font-semibold">Địa chỉ:</span>
                  <br />
                  Số 360, đường Phan Đình Phùng, tỉnh Thái Nguyên.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-accent" />
                <p>
                  <span className="font-semibold">Hotline:</span> 0822.314.555
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 flex-shrink-0 text-accent" />
                <p>
                  <span className="font-semibold">Liên hệ:</span>{" "}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors underline"
                  >
                    Facebook
                  </a>{" "}
                  |{" "}
                  <a
                    href="https://zalo.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors underline"
                  >
                    Zalo
                  </a>{" "}
                  |{" "}
                  <a
                    href="https://ico.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors underline"
                  >
                    Website
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Trang chủ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Du học
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Xuất khẩu lao động
                </a>
              </li>
              <li>
                <a href="#dangky" className="hover:text-accent transition-colors">
                  Đăng ký tư vấn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-navy-foreground/20 mt-8 pt-6 text-center text-sm text-navy-foreground/70">
          <p>© {new Date().getFullYear()} ICO GROUP. Directed by github.com/andrewquandev</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
