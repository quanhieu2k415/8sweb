import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DiemDenDuHoc = () => {
  const destinations = [
    {
      country: "Hàn Quốc",
      flag: "🇰🇷",
      description: "Nền giáo dục tiên tiến, văn hóa K-pop và K-drama nổi tiếng thế giới. Học bổng lên đến 100% và cơ hội việc làm cao sau tốt nghiệp.",
      programs: ["Tiến học D4-1", "Trao đổi D2-6", "Chuyên ngành", "Thạc sĩ E-VISA"],
      link: "/du-hoc-han-quoc",
      color: "from-blue-500 to-blue-600",
    },
    {
      country: "Nhật Bản",
      flag: "🇯🇵",
      description: "Xứ sở mặt trời mọc với nền giáo dục chất lượng cao, công nghệ tiên tiến và văn hóa độc đáo. Chi phí hợp lý với nhiều học bổng.",
      programs: ["THPT", "Cao đẳng - Đại học", "Vừa học vừa làm"],
      link: "/du-hoc-nhat-ban",
      color: "from-red-500 to-red-600",
    },
    {
      country: "Đức",
      flag: "🇩🇪",
      description: "Trung tâm kinh tế châu Âu với chương trình du học nghề miễn học phí. Cơ hội định cư vĩnh viễn sau khi tốt nghiệp.",
      programs: ["Điều dưỡng", "Nhà hàng - Khách sạn", "Điện - Cơ khí"],
      link: "/du-hoc-duc",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      country: "Đài Loan",
      flag: "🇹🇼",
      description: "Chi phí thấp, nhiều học bổng và cơ hội làm thêm. Văn hóa Á Đông gần gũi với Việt Nam.",
      programs: ["Tiếng Trung", "Đại học", "Cao học"],
      link: "/du-hoc-dai-loan",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50">
        <TopBar />
        <Navigation />
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-slide-up">
              Điểm đến du học
            </h1>
            <p className="text-xl opacity-90 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Khám phá các quốc gia du học hấp dẫn cùng ICOGroup
            </p>
          </div>
        </section>

        {/* Destinations Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {destinations.map((dest, index) => (
                <div
                  key={dest.country}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all animate-slide-up group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`bg-gradient-to-r ${dest.color} p-6 text-white`}>
                    <div className="flex items-center gap-4">
                      <span className="text-5xl">{dest.flag}</span>
                      <h2 className="text-2xl font-bold">Du học {dest.country}</h2>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground mb-4">{dest.description}</p>
                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-2">Chương trình:</h3>
                      <div className="flex flex-wrap gap-2">
                        {dest.programs.map((program) => (
                          <span
                            key={program}
                            className="px-3 py-1 bg-muted text-foreground rounded-full text-sm"
                          >
                            {program}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      to={dest.link}
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                    >
                      Tìm hiểu thêm
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Study Abroad */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-8">
              Tại sao nên du học?
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Giáo dục chất lượng", desc: "Tiếp cận nền giáo dục tiên tiến thế giới" },
                { title: "Phát triển bản thân", desc: "Rèn luyện kỹ năng sống và tư duy độc lập" },
                { title: "Cơ hội nghề nghiệp", desc: "Mở rộng cơ hội việc làm quốc tế" },
                { title: "Trải nghiệm văn hóa", desc: "Khám phá văn hóa và con người mới" },
              ].map((item) => (
                <div key={item.title} className="bg-card p-6 rounded-xl shadow-md">
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Chưa biết chọn điểm đến nào?
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Đăng ký tư vấn miễn phí để chuyên gia ICOGroup giúp bạn lựa chọn điểm đến phù hợp nhất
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

export default DiemDenDuHoc;
