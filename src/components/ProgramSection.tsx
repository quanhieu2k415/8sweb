import { GraduationCap, Briefcase, Calendar } from "lucide-react";
import ImageSlider from "./ImageSlider";

const programs = [
  {
    icon: GraduationCap,
    title: "Chương trình Du học",
    description:
      "Hỗ trợ các bạn trẻ đến Nhật Bản – Hàn Quốc – Đài Loan – Đức một cách dễ dàng và uy tín nhất.",
  },
  {
    icon: Briefcase,
    title: "Chương trình Xuất Khẩu Lao Động",
    description:
      "Cam kết việc làm ổn định, lương cao, hợp đồng rõ ràng tại Nhật – Hàn – Đài Loan – Châu Âu.",
  },
  {
    icon: Calendar,
    title: "Hoạt động nổi bật",
    description:
      "Các buổi hội thảo, hướng nghiệp, định hướng hồ sơ và hoạt động ngoại khóa thường xuyên.",
  },
];

const ProgramSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Image Slider */}
          <div className="animate-slide-in-left">
            <ImageSlider />
          </div>

          {/* Right: Programs */}
          <div className="space-y-8 animate-slide-in-right">
            {programs.map((program, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-xl bg-card shadow-soft hover:shadow-card transition-shadow border border-border/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                  <program.icon className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;
