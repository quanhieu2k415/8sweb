import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ThongTinTuyenSinh = () => {
  const news = [
    {
      id: 1,
      title: "[MỚI NHẤT] TẤT TẦN TẬT NHỮNG ĐIỀU LƯU Ý VỀ DU HỌC HÀN QUỐC 2025",
      excerpt: "Du học Hàn Quốc là cơ hội trải nghiệm nền giáo dục đẳng cấp và văn hóa đặc sắc. Tuy nhiên, để hành trình suôn sẻ, bạn cần lưu ý kỹ từ chọn chương trình, chọn trường, chọn ngành...",
      date: "25/11/2024",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2024/11//Anh-dai-dien-Han-2025-web-1-600x314.png",
      link: "/thong-tin-tuyen-sinh/du-hoc-han-quoc-2025",
    },
    {
      id: 2,
      title: "DU HỌC TIẾN HỌC HÀN QUỐC D4-1",
      excerpt: "Là chương trình du học tự túc dành cho du học sinh nước ngoài đến Hàn Quốc để học tập. DHS trải qua 2 giai đoạn: Học tiếng Hàn 06 đến 24 tháng...",
      date: "20/04/2023",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2022/10//Ban-sao-cua-Tour-package-Social-Media-Template-Facebook-Post-1-600x314.png",
      link: "/thong-tin-tuyen-sinh/tien-hoc-d4-1",
    },
    {
      id: 3,
      title: "TRAO ĐỔI SINH VIÊN D2-6",
      excerpt: "Chương trình trao đổi sinh viên được ký kết giữa trường cao đẳng tại Việt Nam và Đại học Hàn Quốc (VISA D2-6). Nhận HỌC BỔNG 100% năm đầu tiên và hỗ trợ KTX.",
      date: "18/03/2023",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2023/03//Orange-Modern-Time-To-Travel-Facebook-Post-1200-%C3%97-900-px-600x314.png",
      link: "/thong-tin-tuyen-sinh/trao-doi-d2-6",
    },
    {
      id: 4,
      title: "DU HỌC CHUYÊN NGÀNH CÓ TOPIK/IELTS",
      excerpt: "Chương trình du học chuyên ngành Hàn Quốc là chương trình du học tự túc dành cho sinh viên nước ngoài đã có chứng chỉ TOPIK 3 đến Hàn Quốc để học tập.",
      date: "24/02/2023",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2022/10//Ban-sao-cua-White-Simple-Explore-Instagram-Post-1-600x314.png",
      link: "/thong-tin-tuyen-sinh/chuyen-nganh",
    },
    {
      id: 5,
      title: "DU HỌC THẠC SĨ HÀN QUỐC E-VISA",
      excerpt: "Là chương trình du học tự túc dành cho sinh viên đã tốt nghiệp đại học (tất cả các chuyên ngành) tại Việt nam đến Hàn Quốc để học tập.",
      date: "08/02/2023",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2023/02//Ban-sao-cua-Banner-D2-3-1-600x314.png",
      link: "/thong-tin-tuyen-sinh/thac-si",
    },
    {
      id: 6,
      title: "Học bổng toàn phần Chính phủ Hàn Quốc",
      excerpt: "Chương trình học bổng toàn phần của Chính phủ Hàn Quốc dành cho bậc đại học được xây dựng với mục tiêu cung cấp cơ hội học tập tại các cơ sở giáo dục đại học.",
      date: "11/08/2022",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2021/11//240974010_919407352119528_7811092901293174154_n-600x314.png",
      link: "/thong-tin-tuyen-sinh/hoc-bong-chinh-phu",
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
              Thông tin tuyển sinh
            </h1>
            <p className="text-xl opacity-90 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Cập nhật các chương trình tuyển sinh du học mới nhất từ ICOGroup
            </p>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item, index) => (
                <article
                  key={item.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all animate-slide-up group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden">
                    <Link
                      to={item.link}
                      aria-label={`Xem chi tiết: ${item.title}`}
                      className="block"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="h-4 w-4" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                      <Link to={item.link} className="focus:outline-none">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {item.excerpt}
                    </p>
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                    >
                      Xem thêm
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Bạn cần tư vấn thêm?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Đội ngũ tư vấn viên ICOGroup luôn sẵn sàng hỗ trợ bạn 24/7
            </p>
            <Link
              to="/#dangky"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors"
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

export default ThongTinTuyenSinh;
