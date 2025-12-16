import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CountUpNumber from "@/components/CountUpNumber";
import { Users, Award, Building, Globe, Target, Heart } from "lucide-react";

const GioiThieu = () => {
  const achievements = [
    { number: 17000, suffix: "+", label: "Học viên du học thành công" },
    { number: 38000, suffix: "+", label: "Học viên học ngoại ngữ" },
    { number: 8000, suffix: "+", label: "Du học sinh Hàn Quốc xuất cảnh" },
    { number: 300, suffix: "+", label: "Đối tác chiến lược tại Nước ngoài" },
    { number: 30, suffix: "+", label: "Chi nhánh trên toàn quốc" },
    { number: 15, suffix: "+", label: "Năm kinh nghiệm" },
  ];

  const values = [
    {
      icon: Target,
      title: "Sứ mệnh",
      description: "Nâng cao chất lượng nguồn nhân lực Việt Nam thông qua giáo dục và đào tạo quốc tế.",
    },
    {
      icon: Heart,
      title: "Giá trị cốt lõi",
      description: "Tận tâm - Chuyên nghiệp - Uy tín - Hiệu quả",
    },
    {
      icon: Globe,
      title: "Tầm nhìn",
      description: "Trở thành tập đoàn nhân lực hàng đầu Việt Nam, kết nối nguồn nhân lực với thế giới.",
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-slide-up">Giới thiệu về ICOGroup</h1>
            <p className="text-xl opacity-90 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              15 năm đồng hành cùng hàng nghìn du học sinh Việt Nam trên con đường chinh phục tri thức quốc tế
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground">Về Tập đoàn ICOGroup</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Là một trong những thương hiệu về đào tạo và cung ứng nhân lực hàng đầu Việt Nam, được đông đảo
                    khách hàng tin yêu, lựa chọn, trong suốt 15 năm qua, Tập đoàn ICOGroup đã không ngừng phát triển và
                    lớn mạnh.
                  </p>
                  <p>
                    Với quy trình du học khép kín từ tư vấn thông tin đầu vào, chọn trường, hoàn thiện hồ sơ, chăm sóc
                    sau nhập cảnh đến giới thiệu việc làm chính thức, ICOGroup luôn đồng hành cùng du học sinh trên con
                    đường học tập và phát triển sự nghiệp.
                  </p>
                  <p>
                    Tính đến nay, ICOGroup có gần 400 nhân sự chất lượng, trên một nửa số nhân sự đó có thời gian học
                    tập và làm việc ở nước ngoài.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8">
                  <img
                    src="https://duhochanico.edu.vn/wp-content/uploads/2023/04/Anh-lo-trinh-web.png"
                    alt="ICOGroup Team"
                    className="rounded-xl w-full shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">Giá trị cốt lõi</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="bg-card rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <value.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Thành tựu nổi bật</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {achievements.map((item, index) => (
                <div
                  key={item.label}
                  className="text-center animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CountUpNumber
                    end={item.number}
                    suffix={item.suffix}
                    duration={2000 + index * 200}
                    className="text-4xl md:text-5xl font-bold text-accent mb-2"
                  />
                  <p className="text-sm opacity-90">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">Tại sao chọn ICOGroup?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Users,
                  title: "Đội ngũ chuyên nghiệp",
                  desc: "Gần 400 nhân sự có kinh nghiệm du học và làm việc nước ngoài",
                },
                { icon: Award, title: "Uy tín 15 năm", desc: "15 năm kinh nghiệm trong lĩnh vực tư vấn du học" },
                { icon: Building, title: "30+ chi nhánh", desc: "Mạng lưới chi nhánh trải dài từ Bắc vào Nam" },
                { icon: Globe, title: "300+ đối tác", desc: "Đối tác chiến lược của hơn 300 trường quốc tế" },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GioiThieu;
