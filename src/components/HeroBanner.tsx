const HeroBanner = () => {
  return (
    <section className="relative w-full h-[400px] md:h-[450px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://duhochanico.edu.vn/wp-content/uploads/2023/04/Banner-web-Han-1.png')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-primary/80 to-navy/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 animate-slide-up">
          TƯ VẤN DU HỌC & XUẤT KHẨU LAO ĐỘNG
        </h1>
        <p
          className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-8 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          Đồng hành cùng bạn trên con đường chinh phục tri thức và cơ hội việc làm quốc tế
        </p>
        <a
          href="#dangky"
          className="inline-flex items-center px-8 py-4 bg-accent text-accent-foreground font-bold text-lg rounded-lg hover:bg-accent/90 transition-all transform hover:scale-105 shadow-lg animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          ĐĂNG KÝ TƯ VẤN MIỄN PHÍ
        </a>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroBanner;
