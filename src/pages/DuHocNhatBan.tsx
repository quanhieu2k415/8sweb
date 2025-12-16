import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { GraduationCap, CheckCircle, Building, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const DuHocNhatBan = () => {
  const programs = [
    {
      title: "Du học THPT Nhật Bản",
      description: "Chương trình dành cho học sinh đang học hoặc đã tốt nghiệp THCS muốn học THPT tại Nhật Bản.",
      benefits: ["Học cùng học sinh Nhật", "Nâng cao khả năng tiếng Nhật", "Cơ hội vào đại học top Nhật"],
      icon: Building,
    },
    {
      title: "Du học Cao đẳng - Đại học",
      description: "Chương trình dành cho học sinh đã tốt nghiệp THPT hoặc tương đương muốn học CĐ/ĐH tại Nhật.",
      benefits: ["Học bổng lên đến 100%", "Đa dạng ngành nghề", "Cơ hội việc làm sau tốt nghiệp"],
      icon: GraduationCap,
    },
    {
      title: "Vừa học vừa làm",
      description: "Chương trình phù hợp với những bạn muốn vừa học tiếng Nhật vừa đi làm thêm để trang trải chi phí.",
      benefits: ["Được làm thêm 28h/tuần", "Học phí hợp lý", "Tích lũy kinh nghiệm làm việc"],
      icon: Briefcase,
    },
  ];

  const reasons = [
    "Nền giáo dục tiên tiến hàng đầu thế giới",
    "Chi phí du học hợp lý, nhiều học bổng",
    "Cơ hội việc làm và định cư cao",
    "Văn hóa phong phú, con người thân thiện",
    "An ninh tốt, môi trường sống lý tưởng",
    "Công nghệ phát triển, nhiều cơ hội thực tập",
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
          className="relative py-20 md:py-32 text-white bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://duhocnhatico.edu.vn/wp-content/uploads/2024/05/RSDFd-scaled.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-up">Du học Nhật Bản</h1>
            <p className="text-xl md:text-2xl opacity-90 mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Khám phá xứ sở mặt trời mọc
            </p>
            <p className="text-lg opacity-80 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Nền giáo dục hàng đầu châu Á với chi phí hợp lý và cơ hội việc làm cao
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
        </section>

        {/* Programs Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">Chương trình du học</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              ICOGroup cung cấp đa dạng chương trình du học Nhật Bản phù hợp với mọi đối tượng
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <program.icon className="h-12 w-12 text-red-500 mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{program.title}</h3>
                  <p className="text-muted-foreground mb-4">{program.description}</p>
                  <ul className="space-y-2">
                    {program.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Japan Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">Tại sao chọn du học Nhật Bản?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reasons.map((reason, index) => (
                <div
                  key={reason}
                  className="bg-card rounded-xl p-6 flex items-center gap-4 shadow-md hover:shadow-lg transition-shadow animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
                  <p className="text-foreground font-medium">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Sẵn sàng cho hành trình du học Nhật Bản?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Đăng ký nhận tư vấn miễn phí từ đội ngũ chuyên gia ICOGroup
            </p>
            <Link
              to="/#dangky"
              className="inline-block bg-white text-red-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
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

export default DuHocNhatBan;
