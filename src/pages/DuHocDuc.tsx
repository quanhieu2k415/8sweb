import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Heart, Wrench, UtensilsCrossed, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const DuHocDuc = () => {
  const programs = [
    {
      title: "Điều dưỡng",
      description: "Chương trình đào tạo điều dưỡng viên chuyên nghiệp tại Đức với mức lương hấp dẫn và cơ hội định cư.",
      benefits: ["Lương từ 2.000-3.500 EUR/tháng", "Học bổng 100%", "Cơ hội định cư vĩnh viễn", "Được đào tạo tiếng Đức miễn phí"],
      icon: Heart,
    },
    {
      title: "Nhà hàng - Khách sạn",
      description: "Chương trình đào tạo nghề nhà hàng khách sạn với tiêu chuẩn châu Âu.",
      benefits: ["Thời gian đào tạo 3 năm", "Được trả lương trong thời gian học", "Chứng chỉ được công nhận toàn EU", "Cơ hội thăng tiến cao"],
      icon: UtensilsCrossed,
    },
    {
      title: "Điện - Cơ khí",
      description: "Chương trình đào tạo kỹ thuật điện, cơ khí theo tiêu chuẩn Đức.",
      benefits: ["Ngành nghề khan hiếm tại Đức", "Mức lương cao", "Được đào tạo công nghệ tiên tiến", "Môi trường làm việc chuyên nghiệp"],
      icon: Wrench,
    },
  ];

  const process = [
    { step: 1, title: "Đăng ký & Tư vấn", desc: "Tư vấn miễn phí, đánh giá hồ sơ" },
    { step: 2, title: "Học tiếng Đức", desc: "Đạt trình độ B1/B2 tại Việt Nam" },
    { step: 3, title: "Nộp hồ sơ", desc: "Chuẩn bị và nộp hồ sơ visa" },
    { step: 4, title: "Xuất cảnh", desc: "Bay sang Đức, bắt đầu hành trình mới" },
    { step: 5, title: "Đào tạo nghề", desc: "Học nghề tại Đức trong 3 năm" },
    { step: 6, title: "Làm việc & Định cư", desc: "Làm việc chính thức, xin định cư" },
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
          style={{ backgroundImage: "url('https://duhocducico.edu.vn/wp-content/uploads/2023/04/Blue-Modern-Travel-Banner-1.png')" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-slide-up">
              Du học nghề Đức
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Cơ hội vàng tại trung tâm châu Âu
            </p>
            <p className="text-lg opacity-80 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Học nghề miễn phí, nhận lương trong thời gian học và cơ hội định cư vĩnh viễn
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
        </section>

        {/* Programs Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-4">
              Các ngành nghề đào tạo
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              ICOGroup cung cấp các chương trình du học nghề Đức với nhiều ngành nghề hot
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {programs.map((program, index) => (
                <div
                  key={program.title}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <program.icon className="h-12 w-12 text-yellow-500 mb-4" />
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

        {/* Process Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Quy trình du học nghề Đức
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {process.map((item, index) => (
                <div
                  key={item.step}
                  className="bg-card rounded-xl p-6 flex items-start gap-4 shadow-md animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold text-xl">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-yellow-500 to-red-500 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Bắt đầu hành trình du học nghề Đức!
            </h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Đăng ký nhận tư vấn miễn phí từ đội ngũ chuyên gia ICOGroup
            </p>
            <Link
              to="/#dangky"
              className="inline-block bg-white text-yellow-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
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

export default DuHocDuc;
