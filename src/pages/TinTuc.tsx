import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const TinTuc = () => {
  const news = [
    {
      id: 1,
      title: "Chạm tới ước mơ du học cùng Đại học Yeungnam",
      excerpt: "Ngày 14/8, ICOGroup đã phối hợp với Đại học Yeungnam tổ chức thành công hội thảo du học Hàn Quốc. Hội thảo diễn ra trong không khí gần gũi, cởi mở...",
      date: "15/08/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/08/Thumb-tin-tuc-web-Han-1.png",
      category: "Sự kiện",
    },
    {
      id: 2,
      title: "Đại học Nữ Seoul & ICOGroup: Bước tiến mới trong hợp tác giáo dục",
      excerpt: "Chiều nay 14/8, Đại học Nữ Seoul – ngôi trường danh giá tại Hàn Quốc đã có chuyến thăm và làm việc tại ICOGroup...",
      date: "14/08/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/08/Thumb-tin-tuc-web-Han.png",
      category: "Hợp tác",
    },
    {
      id: 3,
      title: "ICOGROUP NHẬN CHỨNG NHẬN 'ĐỐI TÁC HỢP TÁC XUẤT SẮC' TỪ ĐẠI HỌC INJE",
      excerpt: "Vừa qua, Tập đoàn ICOGroup vinh dự được Đại học Inje – một trong những trường đại học danh tiếng và lâu đời tại Hàn Quốc – trao tặng chứng nhận...",
      date: "31/07/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/2.png",
      category: "Thành tựu",
    },
    {
      id: 4,
      title: "HƠN 300 HỌC SINH THAM GIA LỄ KHAI GIẢNG DU HỌC HÀN QUỐC TẠI QUẢNG NINH - HẢI PHÒNG",
      excerpt: "Ngày 27/7 vừa qua, không khí tại Lễ khai giảng du học Hàn Quốc do ICOGroup tổ chức thật sự bùng nổ và đầy cảm xúc...",
      date: "27/07/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/1.png",
      category: "Sự kiện",
    },
    {
      id: 5,
      title: "Đại học Konyang mang cơ hội du học Hàn Quốc đến với học sinh Phú Thọ",
      excerpt: "Ngày 22/7, Đại học Konyang đã phối hợp cùng ICOGroup Phú Thọ tổ chức hội thảo du học Hàn Quốc...",
      date: "22/07/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/Thumb-tin-tuc-web-Han-9.png",
      category: "Hội thảo",
    },
    {
      id: 6,
      title: "CHÀO ĐÓN ĐẠI HỌC PYEONGTAEK ĐẾN THĂM & LÀM VIỆC TẠI ICOGROUP",
      excerpt: "ICOGroup vinh dự đón tiếp đại diện Trường Đại học Pyeongtaek – một trong những cơ sở giáo dục uy tín tại Hàn Quốc...",
      date: "11/07/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/Thumb-tin-tuc-web-Han-8.png",
      category: "Hợp tác",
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
              Tin tức
            </h1>
            <p className="text-xl opacity-90 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Cập nhật tin tức mới nhất về hoạt động và sự kiện của ICOGroup
            </p>
          </div>
        </section>

        {/* Featured News */}
        {news[0] && (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all animate-slide-up">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative overflow-hidden">
                    <Link to={`/tin-tuc/${news[0].id}`} className="block">
                      <img
                        src={news[0].image}
                        alt={news[0].title}
                        loading="lazy"
                        className="w-full h-64 lg:h-full object-cover"
                      />
                    </Link>
                    <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                      {news[0].category}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="h-4 w-4" />
                      <span>{news[0].date}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-4 hover:text-primary transition-colors">
                      <Link to={`/tin-tuc/${news[0].id}`}>{news[0].title}</Link>
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      {news[0].excerpt}
                    </p>
                    <Link
                      to={`/tin-tuc/${news[0].id}`}
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                    >
                      Đọc thêm
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </section>
        )}

        {/* News Grid */}
        <section className="py-12 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">Tin tức khác</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.slice(1).map((item, index) => (
                <article
                  key={item.id}
                  className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all animate-slide-up group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden">
                    <Link to={`/tin-tuc/${item.id}`} className="block">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded text-xs font-semibold">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      <Link to={`/tin-tuc/${item.id}`}>{item.title}</Link>
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {item.excerpt}
                    </p>
                    <Link
                      to={`/tin-tuc/${item.id}`}
                      className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all"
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
      </main>

      <Footer />
    </div>
  );
};

export default TinTuc;
