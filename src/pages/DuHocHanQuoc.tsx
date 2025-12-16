import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { GraduationCap, BookOpen, Briefcase, Award, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const DuHocHanQuoc = () => {
  const programs = [
    {
      title: "Du học tiến học D4-1",
      description:
        "Chương trình du học tự túc, học tiếng Hàn 6-24 tháng tại Học viện Ngôn ngữ trực thuộc các trường cao đẳng, đại học.",
      benefits: ["Không yêu cầu TOPIK", "Được làm thêm 20h/tuần", "Học bổng lên đến 50%"],
      link: "/du-hoc-han-quoc/tien-hoc-d4-1",
    },
    {
      title: "Trao đổi sinh viên D2-6",
      description: "Chương trình trao đổi sinh viên được ký kết giữa trường cao đẳng tại Việt Nam và Đại học Hàn Quốc.",
      benefits: ["Học bổng 100% năm đầu", "Hỗ trợ KTX", "Không bắt buộc TOPIK"],
      link: "/du-hoc-han-quoc/trao-doi-d2-6",
    },
    {
      title: "Du học chuyên ngành có TOPIK/IELTS",
      description:
        "Chương trình dành cho sinh viên đã có chứng chỉ TOPIK 3 hoặc IELTS, tuyển thẳng vào học chuyên ngành.",
      benefits: ["Tuyển thẳng chuyên ngành", "Học bổng 30-100%", "Thời gian học 4 năm"],
      link: "/du-hoc-han-quoc/chuyen-nganh",
    },
    {
      title: "Du học Thạc sĩ E-VISA",
      description: "Chương trình dành cho sinh viên đã tốt nghiệp đại học tại Việt Nam đến Hàn Quốc học Thạc sĩ.",
      benefits: ["Miễn chứng minh tài chính", "Thời gian học 2 năm", "Cơ hội định cư"],
      link: "/du-hoc-han-quoc/thac-si",
    },
  ];

  const steps = [
    "Tham gia khóa đào tạo Hành trang Du học Hàn Quốc",
    "Hoàn thiện hồ sơ xin Thư mời, Visa",
    "Xuất cảnh",
    "Học Tiếng Hàn tại các trường tiếng từ 1-2 năm",
    "Học chuyên ngành từ 2-5 năm",
    "Tốt nghiệp. Đi làm tại Hàn Quốc hoặc Việt Nam",
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50">
        <TopBar />
        <Navigation />
      </header>

      <main>
        {/* Hero Section */}
        <section
          className="relative py-24 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://duhochanico.edu.vn/wp-content/uploads/2024/11/DU-HOC-HAN-2025-1024x1024.png')",
          }}
        >
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-up">Du học Hàn Quốc</h1>
            <p className="text-xl md:text-2xl opacity-90 mb-2 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              HỌC BỔNG CHUYÊN NGÀNH
            </p>
            <p
              className="text-5xl md:text-7xl font-bold text-accent animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              30-100%
            </p>
            <p className="mt-6 text-lg animate-slide-up" style={{ animationDelay: "0.3s" }}>
              Hotline: 0822.314.555
            </p>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Chương trình du học</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              ICOGroup cung cấp đa dạng chương trình du học Hàn Quốc phù hợp với mọi đối tượng
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <GraduationCap className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{program.title}</h3>
                  <p className="text-muted-foreground mb-4">{program.description}</p>
                  <ul className="space-y-2 mb-6">
                    {program.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={program.link}
                    className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Lộ trình du học Hàn Quốc</h2>
            <p className="text-center text-muted-foreground mb-12">
              CHỈ CẦN HOÀN THIỆN 6 BƯỚC SAU LÀ BẠN ĐÃ CÓ THỂ CHẠM TAY ĐẾN GIẤC MƠ DU HỌC HÀN QUỐC
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 flex items-start gap-4 shadow-md hover:shadow-lg transition-shadow animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                  <p className="text-foreground font-medium">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Bắt đầu hành trình du học Hàn Quốc ngay hôm nay!</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Đăng ký nhận tư vấn miễn phí từ đội ngũ chuyên gia ICOGroup
            </p>
            <Link
              to="/#dangky"
              className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-lg font-bold text-lg hover:bg-accent/90 transition-colors"
            >
              Đăng ký tư vấn miễn phí
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DuHocHanQuoc;
