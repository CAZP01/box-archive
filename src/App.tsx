import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/providers/AuthProvider";
import Shell from "@/components/Shell";
import LoginPage from "@/pages/LoginPage";
import ProfilPage from "@/pages/ProfilPage";
import MahasiswaDashboard from "@/pages/mahasiswa/Dashboard";
import MataKuliahMahasiswaPage from "@/pages/mahasiswa/MataKuliah";
import ArsipMahasiswaPage from "@/pages/mahasiswa/Arsip";
import ArsipDetailPage from "@/pages/mahasiswa/ArsipDetail";
import ChatbotPage from "@/pages/mahasiswa/Chatbot";
import DosenDashboard from "@/pages/dosen/Dashboard";
import DosenMataKuliahPage from "@/pages/dosen/MataKuliah";
import DosenSesiPage from "@/pages/dosen/Sesi";
import DosenPerangkatPage from "@/pages/dosen/Perangkat";
import DosenArsipPage from "@/pages/dosen/Arsip";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminKelasPage from "@/pages/admin/Kelas";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />

          <Route element={<Shell />}>
            <Route path="/mahasiswa" element={<MahasiswaDashboard />} />
            <Route path="/mahasiswa/mata-kuliah" element={<MataKuliahMahasiswaPage />} />
            <Route path="/mahasiswa/arsip" element={<ArsipMahasiswaPage />} />
            <Route path="/mahasiswa/arsip/:lectureId" element={<ArsipDetailPage />} />
            <Route path="/mahasiswa/chatbot/:lectureId" element={<ChatbotPage />} />
            <Route path="/mahasiswa/profil" element={<ProfilPage />} />

            <Route path="/dosen" element={<DosenDashboard />} />
            <Route path="/dosen/mata-kuliah" element={<DosenMataKuliahPage />} />
            <Route path="/dosen/sesi" element={<DosenSesiPage />} />
            <Route path="/dosen/perangkat" element={<DosenPerangkatPage />} />
            <Route path="/dosen/arsip" element={<DosenArsipPage />} />
            <Route path="/dosen/profil" element={<ProfilPage />} />

            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/kelas" element={<AdminKelasPage />} />
            <Route path="/admin/perangkat" element={<Navigate to="/admin/kelas" replace />} />
            <Route path="/admin/profil" element={<ProfilPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
