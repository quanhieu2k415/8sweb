import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock, Facebook, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { submitContact } from "@/lib/api";

const LienHe = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitContact({
        full_name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        subject: formData.subject || "Chưa chọn chủ đề",
        message: formData.message.trim(),
      });

      if (!response.success) {
        throw new Error(response.error?.message || 'Gửi thất bại');
      }

      toast({
        title: "Gửi thành công!",
        description: "Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.",
      });
      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      console.error("Contact form error:", error);
      toast({
        title: "Có lỗi xảy ra",
        description: error.message || "Vui lòng thử lại sau.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const branches = [
    {
      name: "Trụ sở chính - Thái Nguyên",
      address: "Số 360, đường Phan Đình Phùng, tỉnh Thái Nguyên",
      phone: "0822.314.555",
    },
    {
      name: "Chi nhánh Hà Nội",
      address: "Tầng 5, Tòa nhà Zen Tower, 12 Khuất Duy Tiến, Thanh Xuân, Hà Nội",
      phone: "0822.314.555",
    },
    {
      name: "Chi nhánh TP.HCM",
      address: "Tầng 8, Tòa nhà AB Tower, 76 Lê Lai, Quận 1, TP.HCM",
      phone: "0822.314.555",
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
              Liên hệ với chúng tôi
            </h1>
            <p className="text-xl opacity-90 max-w-2xl animate-slide-up" style={{ animationDelay: "0.2s" }}>
              Đội ngũ tư vấn viên ICOGroup luôn sẵn sàng hỗ trợ bạn 24/7
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Thông tin liên hệ
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl">
                      <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground">Hotline</h3>
                        <p className="text-muted-foreground">0822.314.555</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl">
                      <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground">Email</h3>
                        <p className="text-muted-foreground">contact@icogroup.vn</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl">
                      <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground">Giờ làm việc</h3>
                        <p className="text-muted-foreground">Thứ 2 - Thứ 7: 8:00 - 17:30</p>
                        <p className="text-muted-foreground">Chủ nhật: 8:00 - 12:00</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl">
                      <div className="flex gap-2">
                        <a href="https://facebook.com/icogroup" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
                          <Facebook className="h-5 w-5" />
                        </a>
                        <a href="https://zalo.me/icogroup" target="_blank" rel="noopener noreferrer" className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
                          <MessageCircle className="h-5 w-5" />
                        </a>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Mạng xã hội</h3>
                        <p className="text-muted-foreground">Facebook | Zalo</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Branches */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Hệ thống chi nhánh
                  </h2>
                  <div className="space-y-4">
                    {branches.map((branch) => (
                      <div key={branch.name} className="p-4 bg-muted rounded-xl">
                        <h3 className="font-semibold text-foreground mb-2">{branch.name}</h3>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground mb-1">
                          <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                          <span>{branch.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{branch.phone}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card border border-border rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Gửi tin nhắn cho chúng tôi
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Họ và tên *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-foreground"
                        placeholder="Nhập họ và tên"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Số điện thoại *
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="[0-9]{10,11}"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-foreground"
                        placeholder="Nhập số điện thoại"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      maxLength={255}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-foreground"
                      placeholder="Nhập email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Chủ đề *
                    </label>
                    <select
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-foreground"
                    >
                      <option value="">Chọn chủ đề</option>
                      <option value="Du học Hàn Quốc">Du học Hàn Quốc</option>
                      <option value="Du học Nhật Bản">Du học Nhật Bản</option>
                      <option value="Du học nghề Đức">Du học nghề Đức</option>
                      <option value="Xuất khẩu lao động">Xuất khẩu lao động</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nội dung *
                    </label>
                    <textarea
                      rows={4}
                      required
                      maxLength={1000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none bg-background text-foreground"
                      placeholder="Nhập nội dung tin nhắn..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Đang gửi..." : "Gửi tin nhắn"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="bg-muted rounded-xl overflow-hidden h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.859!2d105.848!3d21.587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDM1JzEzLjIiTiAxMDXCsDUwJzUzLjMiRQ!5e0!3m2!1svi!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LienHe;
