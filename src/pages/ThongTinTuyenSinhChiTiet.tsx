import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo } from "react";

const ThongTinTuyenSinhChiTiet = () => {
  const { slug } = useParams();

  const articles = useMemo(
    () => [
      {
        id: 1,
        title: "[MỚI NHẤT] TẤT TẦN TẬT NHỮNG ĐIỀU LƯU Ý VỀ DU HỌC HÀN QUỐC 2025",
        excerpt:
          "Du học Hàn Quốc là cơ hội trải nghiệm nền giáo dục đẳng cấp và văn hóa đặc sắc. Tuy nhiên, để hành trình suôn sẻ, bạn cần lưu ý kỹ từ chọn chương trình, chọn trường, chọn ngành...",
        date: "25/11/2024",
        image:
          "https://duhochanico.edu.vn/wp-content/uploads/2024/11//Anh-dai-dien-Han-2025-web-1-600x314.png",
        link: "/thong-tin-tuyen-sinh/du-hoc-han-quoc-2025",
      },
      {
        id: 2,
        title: "DU HỌC TIẾNG HỌC HÀN QUỐC D4-1",
        excerpt:
          "Là chương trình du học tự túc dành cho du học sinh nước ngoài đến Hàn Quốc để học tập. DHS trải qua 2 giai đoạn: Học tiếng Hàn 06 đến 24 tháng...",
        date: "20/04/2023",
        image:
          "https://duhochanico.edu.vn/wp-content/uploads/2022/10//Ban-sao-cua-Tour-package-Social-Media-Template-Facebook-Post-1-600x314.png",
        link: "/thong-tin-tuyen-sinh/tien-hoc-d4-1",
      },
      {
        id: 3,
        title: "TRAO ĐỔI SINH VIÊN D2-6",
        excerpt:
          "Chương trình trao đổi sinh viên được ký kết giữa trường cao đẳng tại Việt Nam và Đại học Hàn Quốc (VISA D2-6). Nhận HỌC BỔNG 100% năm đầu tiên và hỗ trợ KTX.",
        date: "18/03/2023",
        image:
          "https://duhochanico.edu.vn/wp-content/uploads/2023/03//Orange-Modern-Time-To-Travel-Facebook-Post-1200-%C3%97-900-px-600x314.png",
        link: "/thong-tin-tuyen-sinh/trao-doi-d2-6",
      },
      {
        id: 4,
        title: "DU HỌC CHUYÊN NGÀNH CÓ TOPIK/IELTS",
        excerpt:
          "Chương trình du học chuyên ngành Hàn Quốc là chương trình du học tự túc dành cho sinh viên nước ngoài đã có chứng chỉ TOPIK 3 đến Hàn Quốc để học tập.",
        date: "24/02/2023",
        image:
          "https://duhochanico.edu.vn/wp-content/uploads/2022/10//Ban-sao-cua-White-Simple-Explore-Instagram-Post-1-600x314.png",
        link: "/thong-tin-tuyen-sinh/chuyen-nganh",
      },
      {
        id: 5,
        title: "DU HỌC THẠC SĨ HÀN QUỐC E-VISA",
        excerpt:
          "Là chương trình du học tự túc dành cho sinh viên đã tốt nghiệp đại học (tất cả các chuyên ngành) tại Việt nam đến Hàn Quốc để học tập.",
        date: "08/02/2023",
        image:
          "https://duhochanico.edu.vn/wp-content/uploads/2023/02//Ban-sao-cua-Banner-D2-3-1-600x314.png",
        link: "/thong-tin-tuyen-sinh/thac-si",
      },
      {
        id: 6,
        title: "Học bổng toàn phần Chính phủ Hàn Quốc",
        excerpt:
          "Chương trình học bổng toàn phần của Chính phủ Hàn Quốc dành cho bậc đại học được xây dựng với mục tiêu cung cấp cơ hội học tập tại các cơ sở giáo dục đại học.",
        date: "11/08/2022",
        image:
          "https://duhochanico.edu.vn/wp-content/uploads/2021/11//240974010_919407352119528_7811092901293174154_n-600x314.png",
        link: "/thong-tin-tuyen-sinh/hoc-bong-chinh-phu",
      },
    ],
    []
  );

  const article = useMemo(() => {
    if (!slug) return undefined;
    return articles.find((a) => a.link.endsWith(`/${slug}`));
  }, [articles, slug]);

  useEffect(() => {
    const pageTitle = article
      ? `${article.title} | Thông tin tuyển sinh`
      : "Thông tin tuyển sinh | ICOGroup";
    document.title = pageTitle.slice(0, 58);
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50">
          <TopBar />
          <Navigation />
        </header>

        <main className="py-16">
          <section className="container mx-auto px-4">
            <div className="bg-card border border-border rounded-xl p-8 text-center">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Không tìm thấy bài viết
              </h1>
              <p className="text-muted-foreground mb-6">
                Liên kết không hợp lệ hoặc bài viết đã được cập nhật.
              </p>
              <Link
                to="/thong-tin-tuyen-sinh"
                className="inline-flex items-center gap-2 text-primary font-semibold"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại Thông tin tuyển sinh
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50">
        <TopBar />
        <Navigation />
      </header>

      <main>
        <section className="py-10">
          <div className="container mx-auto px-4">
            <Link
              to="/thong-tin-tuyen-sinh"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại
            </Link>
          </div>
        </section>

        <article className="pb-16">
          <div className="container mx-auto px-4">
            <header className="max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {article.title}
              </h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
            </header>

            <div className="max-w-4xl mx-auto">
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <img
                  src={article.image}
                  alt={`${article.title} - thông tin tuyển sinh`}
                  loading="lazy"
                  className="w-full h-64 md:h-96 object-cover"
                />
                <div className="p-6 md:p-8">
                  <p className="text-muted-foreground leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="mt-8 rounded-xl border border-border bg-muted p-6">
                    <h2 className="text-lg font-bold text-foreground mb-2">
                      Nội dung đang được cập nhật
                    </h2>
                    <p className="text-muted-foreground">
                      Bạn muốn nhận tư vấn đúng chương trình phù hợp? Hãy để ICOGroup hỗ trợ nhanh.
                    </p>
                    <div className="mt-4">
                      <Link
                        to="/#dangky"
                        className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                      >
                        Đăng ký tư vấn miễn phí
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ThongTinTuyenSinhChiTiet;
