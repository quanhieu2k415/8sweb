import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import GioiThieu from "./pages/GioiThieu";
import DuHocHanQuoc from "./pages/DuHocHanQuoc";
import DuHocNhatBan from "./pages/DuHocNhatBan";
import DuHocDuc from "./pages/DuHocDuc";
import ThongTinTuyenSinh from "./pages/ThongTinTuyenSinh";
import ThongTinTuyenSinhChiTiet from "./pages/ThongTinTuyenSinhChiTiet";
import TinTuc from "./pages/TinTuc";
import CamNang from "./pages/CamNang";
import LienHe from "./pages/LienHe";
import DiemDenDuHoc from "./pages/DiemDenDuHoc";
import BaiVietChiTiet from "./pages/BaiVietChiTiet";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/gioi-thieu" element={<GioiThieu />} />
          <Route path="/du-hoc-han-quoc" element={<DuHocHanQuoc />} />
          <Route path="/du-hoc-nhat-ban" element={<DuHocNhatBan />} />
          <Route path="/du-hoc-duc" element={<DuHocDuc />} />
          <Route path="/thong-tin-tuyen-sinh" element={<ThongTinTuyenSinh />} />
          <Route path="/thong-tin-tuyen-sinh/:slug" element={<ThongTinTuyenSinhChiTiet />} />
          <Route path="/diem-den-du-hoc" element={<DiemDenDuHoc />} />
          <Route path="/cam-nang" element={<CamNang />} />
          <Route path="/cam-nang/:id" element={<BaiVietChiTiet />} />
          <Route path="/tin-tuc" element={<TinTuc />} />
          <Route path="/tin-tuc/:id" element={<BaiVietChiTiet />} />
          <Route path="/lien-he" element={<LienHe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
