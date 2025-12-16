import { useState } from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { submitRegistration } from "@/lib/api";

const programs = [
  "Du học",
  "Xuất khẩu lao động",
  "Đào tạo ngoại ngữ",
];

const countries = ["Nhật Bản", "Hàn Quốc", "Đài Loan", "Đức", "Khác"];

const RegistrationForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOtherCountry, setShowOtherCountry] = useState(false);
  const [formData, setFormData] = useState({
    ho_ten: "",
    nam_sinh: "",
    dia_chi: "",
    chuong_trinh: programs[0],
    quoc_gia: countries[0],
    quoc_gia_khac: "",
    sdt: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "quoc_gia") {
      setShowOtherCountry(value === "Khác");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const country = formData.quoc_gia === "Khác" ? formData.quoc_gia_khac : formData.quoc_gia;

      const response = await submitRegistration({
        full_name: formData.ho_ten.trim(),
        birth_year: formData.nam_sinh ? parseInt(formData.nam_sinh) : undefined,
        address: formData.dia_chi.trim() || undefined,
        phone: formData.sdt.trim(),
        program: formData.chuong_trinh,
        country: country.trim(),
      });

      if (!response.success) {
        throw new Error(response.error?.message || 'Đăng ký thất bại');
      }

      toast({
        title: "Đăng ký thành công!",
        description: "Chúng tôi sẽ liên hệ với bạn sớm nhất.",
      });

      setFormData({
        ho_ten: "",
        nam_sinh: "",
        dia_chi: "",
        chuong_trinh: programs[0],
        quoc_gia: countries[0],
        quoc_gia_khac: "",
        sdt: "",
      });
      setShowOtherCountry(false);
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({
        title: "Có lỗi xảy ra",
        description: error.message || "Vui lòng thử lại sau.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="dangky" className="py-16 px-4 bg-muted/50">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-card rounded-2xl shadow-card p-8 md:p-10 border border-border/50">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              ĐĂNG KÝ TƯ VẤN NHANH
            </h2>
            <p className="text-muted-foreground">
              Để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Họ tên */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Họ và Tên <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                name="ho_ten"
                value={formData.ho_ten}
                onChange={handleChange}
                required
                maxLength={100}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Nguyễn Văn A"
              />
            </div>

            {/* Năm sinh */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Năm Sinh <span className="text-destructive">*</span>
              </label>
              <input
                type="number"
                name="nam_sinh"
                value={formData.nam_sinh}
                onChange={handleChange}
                required
                min="1950"
                max="2010"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="2000"
              />
            </div>

            {/* Địa chỉ */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Địa Chỉ <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                name="dia_chi"
                value={formData.dia_chi}
                onChange={handleChange}
                required
                maxLength={200}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Thái Nguyên"
              />
            </div>

            {/* Chương trình */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Chương Trình Quan Tâm <span className="text-destructive">*</span>
              </label>
              <select
                name="chuong_trinh"
                value={formData.chuong_trinh}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              >
                {programs.map((program) => (
                  <option key={program} value={program}>
                    {program}
                  </option>
                ))}
              </select>
            </div>

            {/* Quốc gia */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Quốc Gia Muốn Đến <span className="text-destructive">*</span>
              </label>
              <select
                name="quoc_gia"
                value={formData.quoc_gia}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Quốc gia khác */}
            {showOtherCountry && (
              <div className="animate-fade-in">
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Nhập quốc gia khác
                </label>
                <input
                  type="text"
                  name="quoc_gia_khac"
                  value={formData.quoc_gia_khac}
                  onChange={handleChange}
                  maxLength={50}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="Ví dụ: Úc, Canada..."
                />
              </div>
            )}

            {/* Số điện thoại */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Số Điện Thoại <span className="text-destructive">*</span>
              </label>
              <input
                type="tel"
                name="sdt"
                value={formData.sdt}
                onChange={handleChange}
                required
                pattern="[0-9]{10,11}"
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="0912345678"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all",
                "bg-primary text-primary-foreground hover:bg-primary/90",
                "disabled:opacity-70 disabled:cursor-not-allowed",
                "transform hover:scale-[1.02] active:scale-[0.98]"
              )}
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Đang gửi...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  GỬI THÔNG TIN
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
