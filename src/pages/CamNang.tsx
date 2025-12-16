import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const CamNang = () => {
  const articles = [
    {
      id: 1,
      title: "Học bổng GKS là gì? Điều kiện và quy trình xin ra sao?",
      excerpt: "Bạn đang tìm kiếm một suất học bổng toàn phần để thực hiện giấc mơ du học Hàn Quốc mà không cần lo lắng về học phí, sinh hoạt hay chứng minh tài chính?",
      date: "23/06/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//hoc-bong-gks-la-gi-600x314.jpg",
      category: "Học bổng",
    },
    {
      id: 2,
      title: "Lộ trình ở lại Hàn Quốc sau khi tốt nghiệp: Bí quyết du học sinh cần biết",
      excerpt: "Du học Hàn Quốc là ước mơ của nhiều bạn trẻ Việt Nam, không chỉ vì chất lượng giáo dục mà còn bởi cơ hội phát triển sự nghiệp sau khi tốt nghiệp.",
      date: "23/06/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//lo-trinh-dinh-cu-dai-han-tai-han-quoc-sau-tot-nghiep-600x314.jpg",
      category: "Định cư",
    },
    {
      id: 3,
      title: "Phỏng vấn du học Hàn Quốc: Những câu hỏi phổ biến và cách trả lời",
      excerpt: "Buổi phỏng vấn là cánh cửa cuối cùng quyết định bạn có thể thực sự bước chân tới Hàn Quốc du học hay không.",
      date: "09/06/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//nhung-cau-hoi-phong-van-du-hoc-han-thuong-gap-600x314.jpg",
      category: "Phỏng vấn",
    },
    {
      id: 4,
      title: "Hướng dẫn trả lời câu hỏi phỏng vấn: 'Tại sao lại chọn Hàn Quốc để du học?'",
      excerpt: "Đây là một trong những câu hỏi quan trọng nhất trong buổi phỏng vấn du học Hàn Quốc. Câu trả lời của bạn sẽ thể hiện sự hiểu biết về đất nước...",
      date: "05/06/2025",
      image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//vi-sao-em-chon-du-hoc-han-quoc-600x314.jpg",
      category: "Phỏng vấn",
    },
  ];

  const categories = [
    { name: "Tất cả", count: 50 },
    { name: "Cẩm nang du học", count: 25 },
    { name: "Học bổng", count: 10 },
    { name: "Phỏng vấn", count: 8 },
    { name: "Định cư", count: 7 },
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
              Cẩm nang du học sinh
            </h1>
            <p className="text-xl opacity-90 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Chia sẻ kinh nghiệm, bí quyết và thông tin hữu ích cho du học sinh
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-xl p-6 sticky top-32">
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Danh mục
                  </h3>
                  <ul className="space-y-2">
                    {categories.map((cat) => (
                      <li key={cat.name}>
                        <button className="w-full flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted transition-colors text-left">
                          <span className="text-foreground">{cat.name}</span>
                          <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded">
                            {cat.count}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Articles Grid */}
              <div className="lg:col-span-3">
                <div className="grid md:grid-cols-2 gap-8">
                  {articles.map((article, index) => (
                    <article
                      key={article.id}
                      className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all animate-slide-up group"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="relative overflow-hidden">
                        <Link to={`/cam-nang/${article.id}`} className="block">
                          <img
                            src={article.image}
                            alt={article.title}
                            loading="lazy"
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                        <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded text-xs font-semibold">
                          {article.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <Calendar className="h-4 w-4" />
                          <span>{article.date}</span>
                        </div>
                        <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          <Link to={`/cam-nang/${article.id}`}>{article.title}</Link>
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                          {article.excerpt}
                        </p>
                        <Link
                          to={`/cam-nang/${article.id}`}
                          className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all"
                        >
                          Đọc thêm
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CamNang;
