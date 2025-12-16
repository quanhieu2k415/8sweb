import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, ArrowLeft, User, Share2, Facebook, Twitter } from "lucide-react";
import { Link, useParams, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Shared article data
const camNangArticles = [
  {
    id: 1,
    title: "Học bổng GKS là gì? Điều kiện và quy trình xin ra sao?",
    excerpt: "Bạn đang tìm kiếm một suất học bổng toàn phần để thực hiện giấc mơ du học Hàn Quốc mà không cần lo lắng về học phí, sinh hoạt hay chứng minh tài chính?",
    content: `
      <h2>Học bổng GKS là gì?</h2>
      <p>Học bổng GKS (Global Korea Scholarship), trước đây được gọi là KGSP (Korean Government Scholarship Program), là chương trình học bổng toàn phần do Chính phủ Hàn Quốc tài trợ. Đây là một trong những học bổng danh giá và được săn đón nhất dành cho sinh viên quốc tế muốn theo học tại các trường đại học uy tín tại Hàn Quốc.</p>
      
      <h2>Quyền lợi khi nhận học bổng GKS</h2>
      <ul>
        <li>Miễn 100% học phí trong suốt khóa học</li>
        <li>Sinh hoạt phí hàng tháng: 1.000.000 KRW/tháng</li>
        <li>Vé máy bay khứ hồi</li>
        <li>Bảo hiểm y tế</li>
        <li>Hỗ trợ chi phí học tiếng Hàn 1 năm trước khi vào chuyên ngành</li>
      </ul>
      
      <h2>Điều kiện xin học bổng GKS</h2>
      <p>Để đủ điều kiện đăng ký học bổng GKS, ứng viên cần đáp ứng các tiêu chí sau:</p>
      <ul>
        <li>Có quốc tịch của một trong các quốc gia được chấp nhận (Việt Nam nằm trong danh sách)</li>
        <li>Có sức khỏe tốt, cả về thể chất và tinh thần</li>
        <li>Độ tuổi phù hợp với từng bậc học (thường dưới 25 tuổi với bậc đại học)</li>
        <li>Đã tốt nghiệp THPT hoặc sẽ tốt nghiệp trước thời điểm nhập học</li>
        <li>GPA tối thiểu 80/100 hoặc tương đương</li>
      </ul>
      
      <h2>Quy trình xin học bổng GKS</h2>
      <ol>
        <li><strong>Nghiên cứu và chuẩn bị hồ sơ:</strong> Tìm hiểu kỹ yêu cầu và chuẩn bị đầy đủ các giấy tờ cần thiết</li>
        <li><strong>Nộp hồ sơ:</strong> Có thể nộp qua Đại sứ quán Hàn Quốc hoặc trực tiếp tại các trường đại học</li>
        <li><strong>Xét duyệt hồ sơ:</strong> Hội đồng xét duyệt đánh giá và lựa chọn ứng viên</li>
        <li><strong>Phỏng vấn:</strong> Ứng viên đạt vòng hồ sơ sẽ được mời phỏng vấn</li>
        <li><strong>Công bố kết quả:</strong> Kết quả cuối cùng được công bố sau khi hoàn tất các vòng xét duyệt</li>
      </ol>
    `,
    date: "23/06/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//hoc-bong-gks-la-gi-600x314.jpg",
    category: "Học bổng",
    author: "ICO Group",
  },
  {
    id: 2,
    title: "Lộ trình ở lại Hàn Quốc sau khi tốt nghiệp: Bí quyết du học sinh cần biết",
    excerpt: "Du học Hàn Quốc là ước mơ của nhiều bạn trẻ Việt Nam, không chỉ vì chất lượng giáo dục mà còn bởi cơ hội phát triển sự nghiệp sau khi tốt nghiệp.",
    content: `
      <h2>Tại sao nên ở lại Hàn Quốc sau khi tốt nghiệp?</h2>
      <p>Hàn Quốc là một trong những nền kinh tế phát triển hàng đầu châu Á, với nhiều cơ hội việc làm hấp dẫn trong các lĩnh vực công nghệ, sản xuất, dịch vụ và nhiều ngành nghề khác. Việc ở lại làm việc sau khi tốt nghiệp không chỉ giúp bạn tích lũy kinh nghiệm quốc tế mà còn mở ra cánh cửa định cư lâu dài.</p>
      
      <h2>Các loại visa cho du học sinh sau khi tốt nghiệp</h2>
      <ul>
        <li><strong>Visa D-10 (Job Seeking):</strong> Visa tìm việc, cho phép ở lại Hàn Quốc tối đa 2 năm để tìm kiếm cơ hội việc làm</li>
        <li><strong>Visa E-7 (Professional Work):</strong> Visa lao động chuyên môn, yêu cầu có hợp đồng lao động với doanh nghiệp Hàn Quốc</li>
        <li><strong>Visa F-2 (Resident):</strong> Visa cư trú, dành cho những người đạt đủ điểm theo hệ thống điểm của Bộ Tư pháp</li>
      </ul>
      
      <h2>Lộ trình định cư tại Hàn Quốc</h2>
      <ol>
        <li><strong>Giai đoạn 1:</strong> Hoàn thành chương trình học và duy trì kết quả tốt</li>
        <li><strong>Giai đoạn 2:</strong> Chuyển đổi sang visa D-10 để tìm việc làm</li>
        <li><strong>Giai đoạn 3:</strong> Có được việc làm và chuyển sang visa E-7</li>
        <li><strong>Giai đoạn 4:</strong> Tích lũy thời gian làm việc để đủ điều kiện xin visa F-2</li>
        <li><strong>Giai đoạn 5:</strong> Xin thẻ cư trú vĩnh viễn (F-5) sau khi đủ điều kiện</li>
      </ol>
    `,
    date: "23/06/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//lo-trinh-dinh-cu-dai-han-tai-han-quoc-sau-tot-nghiep-600x314.jpg",
    category: "Định cư",
    author: "ICO Group",
  },
  {
    id: 3,
    title: "Phỏng vấn du học Hàn Quốc: Những câu hỏi phổ biến và cách trả lời",
    excerpt: "Buổi phỏng vấn là cánh cửa cuối cùng quyết định bạn có thể thực sự bước chân tới Hàn Quốc du học hay không.",
    content: `
      <h2>Tầm quan trọng của buổi phỏng vấn du học</h2>
      <p>Phỏng vấn là bước quan trọng trong quy trình xin visa du học Hàn Quốc. Đây là cơ hội để bạn thể hiện sự nghiêm túc, động lực học tập và khả năng thích ứng với môi trường mới.</p>
      
      <h2>Những câu hỏi thường gặp</h2>
      <h3>1. Tại sao bạn chọn du học Hàn Quốc?</h3>
      <p>Câu trả lời nên thể hiện sự hiểu biết về Hàn Quốc, ngành học bạn chọn và lý do cụ thể tại sao Hàn Quốc là điểm đến phù hợp với mục tiêu của bạn.</p>
      
      <h3>2. Bạn có kế hoạch gì sau khi tốt nghiệp?</h3>
      <p>Hãy trình bày rõ ràng kế hoạch tương lai, cho thấy bạn đã suy nghĩ kỹ về con đường sự nghiệp và cách áp dụng kiến thức học được.</p>
      
      <h3>3. Tại sao chọn trường này?</h3>
      <p>Nghiên cứu kỹ về trường đại học, các chương trình đào tạo, điểm mạnh và lý do trường phù hợp với bạn.</p>
      
      <h2>Mẹo chuẩn bị phỏng vấn</h2>
      <ul>
        <li>Nghiên cứu kỹ về trường và ngành học</li>
        <li>Chuẩn bị câu trả lời cho các câu hỏi phổ biến</li>
        <li>Luyện tập trả lời trước gương hoặc với người thân</li>
        <li>Chuẩn bị tâm lý thoải mái, tự tin</li>
        <li>Đến sớm và ăn mặc lịch sự</li>
      </ul>
    `,
    date: "09/06/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//nhung-cau-hoi-phong-van-du-hoc-han-thuong-gap-600x314.jpg",
    category: "Phỏng vấn",
    author: "ICO Group",
  },
  {
    id: 4,
    title: "Hướng dẫn trả lời câu hỏi phỏng vấn: 'Tại sao lại chọn Hàn Quốc để du học?'",
    excerpt: "Đây là một trong những câu hỏi quan trọng nhất trong buổi phỏng vấn du học Hàn Quốc. Câu trả lời của bạn sẽ thể hiện sự hiểu biết về đất nước...",
    content: `
      <h2>Tại sao câu hỏi này quan trọng?</h2>
      <p>Câu hỏi "Tại sao chọn Hàn Quốc để du học?" là cách để người phỏng vấn đánh giá mức độ nghiêm túc và sự chuẩn bị của bạn. Câu trả lời tốt sẽ cho thấy bạn đã tìm hiểu kỹ về Hàn Quốc và có lý do chính đáng để chọn quốc gia này.</p>
      
      <h2>Cách xây dựng câu trả lời</h2>
      <h3>1. Nói về chất lượng giáo dục</h3>
      <p>Hàn Quốc có hệ thống giáo dục tiên tiến, nhiều trường đại học nằm trong top thế giới như Seoul National University, KAIST, Yonsei University...</p>
      
      <h3>2. Đề cập đến cơ hội nghề nghiệp</h3>
      <p>Hàn Quốc là nền kinh tế lớn, có nhiều tập đoàn đa quốc gia như Samsung, LG, Hyundai... tạo ra nhiều cơ hội việc làm.</p>
      
      <h3>3. Chia sẻ về văn hóa và ngôn ngữ</h3>
      <p>Nếu bạn yêu thích văn hóa Hàn Quốc, hãy chia sẻ một cách chân thành nhưng cũng cần thể hiện mối liên hệ với mục tiêu học tập.</p>
      
      <h2>Ví dụ câu trả lời mẫu</h2>
      <p>"Em chọn Hàn Quốc vì ba lý do chính. Thứ nhất, Hàn Quốc có nền giáo dục tiên tiến, đặc biệt trong lĩnh vực công nghệ thông tin mà em đang theo đuổi. Thứ hai, em muốn có cơ hội thực tập và làm việc tại các công ty công nghệ hàng đầu thế giới có trụ sở tại Hàn Quốc. Thứ ba, em tin rằng việc học tiếng Hàn và trải nghiệm văn hóa Hàn Quốc sẽ mở ra nhiều cơ hội trong tương lai."</p>
    `,
    date: "05/06/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/06//vi-sao-em-chon-du-hoc-han-quoc-600x314.jpg",
    category: "Phỏng vấn",
    author: "ICO Group",
  },
];

const tinTucArticles = [
  {
    id: 1,
    title: "Chạm tới ước mơ du học cùng Đại học Yeungnam",
    excerpt: "Ngày 14/8, ICOGroup đã phối hợp với Đại học Yeungnam tổ chức thành công hội thảo du học Hàn Quốc. Hội thảo diễn ra trong không khí gần gũi, cởi mở...",
    content: `
      <h2>Hội thảo du học Hàn Quốc cùng Đại học Yeungnam</h2>
      <p>Ngày 14/8, ICOGroup đã phối hợp với Đại học Yeungnam tổ chức thành công hội thảo du học Hàn Quốc. Hội thảo diễn ra trong không khí gần gũi, cởi mở với sự tham gia của hàng trăm học sinh, sinh viên và phụ huynh.</p>
      
      <h2>Về Đại học Yeungnam</h2>
      <p>Đại học Yeungnam là một trong những trường đại học tư thục lớn nhất Hàn Quốc, được thành lập năm 1967. Trường có khuôn viên rộng lớn, cơ sở vật chất hiện đại và đội ngũ giảng viên chất lượng cao.</p>
      
      <h2>Những điểm nổi bật tại hội thảo</h2>
      <ul>
        <li>Giới thiệu chi tiết về các chương trình đào tạo</li>
        <li>Chia sẻ kinh nghiệm từ cựu du học sinh</li>
        <li>Tư vấn trực tiếp về hồ sơ và học bổng</li>
        <li>Cơ hội phỏng vấn trực tiếp với đại diện nhà trường</li>
      </ul>
      
      <h2>Cơ hội dành cho du học sinh</h2>
      <p>Đại học Yeungnam cung cấp nhiều suất học bổng hấp dẫn cho sinh viên quốc tế, bao gồm học bổng giảm 30-100% học phí tùy theo thành tích học tập. Ngoài ra, trường còn có nhiều chương trình hỗ trợ sinh viên quốc tế hòa nhập với cuộc sống học tập tại Hàn Quốc.</p>
    `,
    date: "15/08/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/08/Thumb-tin-tuc-web-Han-1.png",
    category: "Sự kiện",
    author: "ICO Group",
  },
  {
    id: 2,
    title: "Đại học Nữ Seoul & ICOGroup: Bước tiến mới trong hợp tác giáo dục",
    excerpt: "Chiều nay 14/8, Đại học Nữ Seoul – ngôi trường danh giá tại Hàn Quốc đã có chuyến thăm và làm việc tại ICOGroup...",
    content: `
      <h2>Đại học Nữ Seoul thăm và làm việc tại ICOGroup</h2>
      <p>Chiều nay 14/8, Đại học Nữ Seoul – ngôi trường danh giá tại Hàn Quốc đã có chuyến thăm và làm việc tại ICOGroup. Đây là bước tiến quan trọng trong việc mở rộng hợp tác giáo dục giữa hai bên.</p>
      
      <h2>Về Đại học Nữ Seoul</h2>
      <p>Đại học Nữ Seoul (Seoul Women's University) là một trong những trường đại học nữ uy tín nhất tại Hàn Quốc, được thành lập năm 1961. Trường nổi tiếng với các chương trình đào tạo về kinh doanh, nghệ thuật, và khoa học xã hội.</p>
      
      <h2>Nội dung hợp tác</h2>
      <ul>
        <li>Trao đổi sinh viên giữa hai bên</li>
        <li>Hỗ trợ tuyển sinh và học bổng</li>
        <li>Tổ chức các hoạt động giao lưu văn hóa</li>
        <li>Phát triển chương trình đào tạo liên kết</li>
      </ul>
    `,
    date: "14/08/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/08/Thumb-tin-tuc-web-Han.png",
    category: "Hợp tác",
    author: "ICO Group",
  },
  {
    id: 3,
    title: "ICOGROUP NHẬN CHỨNG NHẬN 'ĐỐI TÁC HỢP TÁC XUẤT SẮC' TỪ ĐẠI HỌC INJE",
    excerpt: "Vừa qua, Tập đoàn ICOGroup vinh dự được Đại học Inje – một trong những trường đại học danh tiếng và lâu đời tại Hàn Quốc – trao tặng chứng nhận...",
    content: `
      <h2>ICOGroup vinh dự nhận chứng nhận từ Đại học Inje</h2>
      <p>Vừa qua, Tập đoàn ICOGroup vinh dự được Đại học Inje – một trong những trường đại học danh tiếng và lâu đời tại Hàn Quốc – trao tặng chứng nhận "Đối tác hợp tác xuất sắc". Đây là sự ghi nhận xứng đáng cho những nỗ lực không ngừng của ICOGroup trong việc kết nối sinh viên Việt Nam với các trường đại học uy tín tại Hàn Quốc.</p>
      
      <h2>Ý nghĩa của chứng nhận</h2>
      <p>Chứng nhận này khẳng định vị thế của ICOGroup là đối tác đáng tin cậy trong lĩnh vực tư vấn du học Hàn Quốc. Trong suốt nhiều năm hợp tác, ICOGroup đã hỗ trợ hàng trăm sinh viên Việt Nam thành công trong hành trình du học tại Đại học Inje.</p>
    `,
    date: "31/07/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/2.png",
    category: "Thành tựu",
    author: "ICO Group",
  },
  {
    id: 4,
    title: "HƠN 300 HỌC SINH THAM GIA LỄ KHAI GIẢNG DU HỌC HÀN QUỐC TẠI QUẢNG NINH - HẢI PHÒNG",
    excerpt: "Ngày 27/7 vừa qua, không khí tại Lễ khai giảng du học Hàn Quốc do ICOGroup tổ chức thật sự bùng nổ và đầy cảm xúc...",
    content: `
      <h2>Lễ khai giảng du học Hàn Quốc hoành tráng</h2>
      <p>Ngày 27/7 vừa qua, không khí tại Lễ khai giảng du học Hàn Quốc do ICOGroup tổ chức thật sự bùng nổ và đầy cảm xúc. Với sự tham gia của hơn 300 học sinh và phụ huynh từ hai tỉnh Quảng Ninh và Hải Phòng, sự kiện đã trở thành điểm nhấn quan trọng trong mùa tuyển sinh năm nay.</p>
      
      <h2>Nội dung chương trình</h2>
      <ul>
        <li>Giới thiệu về các chương trình du học Hàn Quốc</li>
        <li>Chia sẻ kinh nghiệm từ các du học sinh đã thành công</li>
        <li>Tư vấn trực tiếp về hồ sơ và thủ tục</li>
        <li>Giải đáp thắc mắc từ phụ huynh và học sinh</li>
      </ul>
    `,
    date: "27/07/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/1.png",
    category: "Sự kiện",
    author: "ICO Group",
  },
  {
    id: 5,
    title: "Đại học Konyang mang cơ hội du học Hàn Quốc đến với học sinh Phú Thọ",
    excerpt: "Ngày 22/7, Đại học Konyang đã phối hợp cùng ICOGroup Phú Thọ tổ chức hội thảo du học Hàn Quốc...",
    content: `
      <h2>Hội thảo du học cùng Đại học Konyang</h2>
      <p>Ngày 22/7, Đại học Konyang đã phối hợp cùng ICOGroup Phú Thọ tổ chức hội thảo du học Hàn Quốc. Sự kiện đã thu hút đông đảo học sinh và phụ huynh quan tâm đến cơ hội du học tại Hàn Quốc.</p>
      
      <h2>Về Đại học Konyang</h2>
      <p>Đại học Konyang là trường đại học tư thục có uy tín tại Hàn Quốc, nổi tiếng với các chương trình đào tạo y khoa và khoa học sức khỏe. Trường có khuôn viên hiện đại và nhiều chính sách hỗ trợ sinh viên quốc tế.</p>
    `,
    date: "22/07/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/Thumb-tin-tuc-web-Han-9.png",
    category: "Hội thảo",
    author: "ICO Group",
  },
  {
    id: 6,
    title: "CHÀO ĐÓN ĐẠI HỌC PYEONGTAEK ĐẾN THĂM & LÀM VIỆC TẠI ICOGROUP",
    excerpt: "ICOGroup vinh dự đón tiếp đại diện Trường Đại học Pyeongtaek – một trong những cơ sở giáo dục uy tín tại Hàn Quốc...",
    content: `
      <h2>Đại học Pyeongtaek thăm ICOGroup</h2>
      <p>ICOGroup vinh dự đón tiếp đại diện Trường Đại học Pyeongtaek – một trong những cơ sở giáo dục uy tín tại Hàn Quốc. Chuyến thăm này mở ra nhiều cơ hội hợp tác mới trong lĩnh vực giáo dục và đào tạo.</p>
      
      <h2>Về Đại học Pyeongtaek</h2>
      <p>Đại học Pyeongtaek được thành lập năm 1912, là một trong những trường đại học có lịch sử lâu đời tại Hàn Quốc. Trường có đa dạng các chương trình đào tạo và nhiều chính sách học bổng hấp dẫn cho sinh viên quốc tế.</p>
    `,
    date: "11/07/2025",
    image: "https://duhochanico.edu.vn/wp-content/uploads/2025/07/Thumb-tin-tuc-web-Han-8.png",
    category: "Hợp tác",
    author: "ICO Group",
  },
];

const BaiVietChiTiet = () => {
  const { id } = useParams();
  const location = useLocation();
  
  // Determine which type of article based on URL path
  const isCamNang = location.pathname.startsWith('/cam-nang/');
  const articles = isCamNang ? camNangArticles : tinTucArticles;
  const backLink = isCamNang ? '/cam-nang' : '/tin-tuc';
  const backText = isCamNang ? 'Cẩm nang du học sinh' : 'Tin tức';
  
  const article = articles.find((a) => a.id === parseInt(id || '0'));

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50">
          <TopBar />
          <Navigation />
        </header>
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Không tìm thấy bài viết</h1>
          <p className="text-muted-foreground mb-8">Bài viết bạn tìm kiếm không tồn tại hoặc đã bị xóa.</p>
          <Link to={backLink}>
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại {backText}
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Get related articles (same category, excluding current)
  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50">
        <TopBar />
        <Navigation />
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16">
          <div className="container mx-auto px-4">
            <Link
              to={backLink}
              className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại {backText}
            </Link>
            <span className="inline-block bg-primary-foreground/20 text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold mb-4">
              {article.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-slide-up max-w-4xl">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <article className="lg:col-span-2">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-auto rounded-xl mb-8 shadow-lg"
                />
                
                <div 
                  className="prose prose-lg max-w-none
                    prose-headings:text-foreground prose-headings:font-bold
                    prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
                    prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
                    prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4
                    prose-ul:text-muted-foreground prose-ul:my-4
                    prose-ol:text-muted-foreground prose-ol:my-4
                    prose-li:my-2
                    prose-strong:text-foreground"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {/* Share Section */}
                <div className="mt-12 pt-8 border-t border-border">
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-foreground flex items-center gap-2">
                      <Share2 className="h-5 w-5" />
                      Chia sẻ bài viết:
                    </span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="rounded-full">
                        <Facebook className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </article>

              {/* Sidebar */}
              <aside className="lg:col-span-1">
                <div className="sticky top-32 space-y-8">
                  {/* Related Articles */}
                  {relatedArticles.length > 0 && (
                    <div className="bg-card border border-border rounded-xl p-6">
                      <h3 className="font-bold text-foreground mb-4">Bài viết liên quan</h3>
                      <div className="space-y-4">
                        {relatedArticles.map((related) => (
                          <Link
                            key={related.id}
                            to={`${backLink}/${related.id}`}
                            className="block group"
                          >
                            <div className="flex gap-3">
                              <img
                                src={related.image}
                                alt={related.title}
                                className="w-20 h-16 object-cover rounded-lg flex-shrink-0"
                              />
                              <div>
                                <h4 className="font-medium text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
                                  {related.title}
                                </h4>
                                <span className="text-xs text-muted-foreground">{related.date}</span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="bg-primary text-primary-foreground rounded-xl p-6">
                    <h3 className="font-bold mb-3">Bạn cần tư vấn?</h3>
                    <p className="text-sm opacity-90 mb-4">
                      Liên hệ ngay với ICO Group để được tư vấn miễn phí về du học Hàn Quốc!
                    </p>
                    <Link to="/lien-he">
                      <Button variant="secondary" className="w-full">
                        Liên hệ ngay
                      </Button>
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BaiVietChiTiet;
