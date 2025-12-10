import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { ChevronRight, Zap, Award, Headphones, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const WHATSAPP_NUMBER = "62812345678";
const DEFAULT_MESSAGE = "Halo, saya tertarik dengan layanan Anda. Bisa konsultasi lebih lanjut?";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: DEFAULT_MESSAGE,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createLeadMutation = trpc.leads.create.useMutation();

  const handleWhatsAppClick = async (customMessage?: string) => {
    if (!formData.name || !formData.phone) {
      toast.error("Mohon isi nama dan nomor telepon terlebih dahulu");
      return;
    }

    setIsSubmitting(true);
    try {
      // Save lead to database
      await createLeadMutation.mutateAsync({
        name: formData.name,
        phone: formData.phone,
        message: customMessage || formData.message,
      });

      // Open WhatsApp
      const message = encodeURIComponent(
        `Nama: ${formData.name}\nNomor: ${formData.phone}\n\n${customMessage || formData.message}`
      );
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
      window.open(whatsappUrl, "_blank");

      toast.success("Lead berhasil disimpan!");
      setFormData({ name: "", phone: "", message: DEFAULT_MESSAGE });
    } catch (error) {
      toast.error("Gagal menyimpan lead");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const portfolioItems = [
    {
      title: "Signage Neon Minimalis",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop",
    },
    {
      title: "Huruf Timbul Stainless",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    },
    {
      title: "Akrilik Custom Design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    },
    {
      title: "Neon Box Warna-warni",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop",
    },
    {
      title: "Signage Outdoor Modern",
      image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=400&h=300&fit=crop",
    },
    {
      title: "Branding Profesional",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Proses Cepat",
      description: "Pengerjaan cepat dengan mesin modern dan tim berpengalaman lebih dari 5 tahun.",
    },
    {
      icon: Award,
      title: "Kualitas Terbaik",
      description: "Menggunakan material premium dengan standar kontrol kualitas internasional.",
    },
    {
      icon: Headphones,
      title: "Konsultasi Gratis",
      description: "Tim profesional siap membantu dari desain, perhitungan hingga pengiriman produk.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-900">ProSignage</div>
          <Button
            onClick={() => handleWhatsAppClick()}
            className="bg-green-600 hover:bg-green-700 text-white"
            disabled={isSubmitting}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Chat Sekarang
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Spesialis Jasa Pembuatan Signage, Neon Box & Huruf Timbul
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Solusi all-in-one advertising profesional untuk bisnis Anda. Dari desain hingga pemasangan, kami tangani semuanya dengan kualitas terbaik.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => handleWhatsAppClick()}
                  className="bg-green-600 hover:bg-green-700 text-white text-lg py-6 px-8"
                  disabled={isSubmitting}
                >
                  Order Sekarang
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-gray-900 text-lg py-6 px-8"
                >
                  Lihat Portfolio
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop"
                alt="Signage profesional"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lead Capture Form */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Hubungi Kami Sekarang</h2>
            <p className="text-gray-600 mb-8">Isi form di bawah dan tim kami akan menghubungi Anda segera.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Lengkap
                </label>
                <Input
                  type="text"
                  placeholder="Masukkan nama Anda"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor WhatsApp
                </label>
                <Input
                  type="tel"
                  placeholder="62812345678 atau 0812345678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pesan (Opsional)
                </label>
                <Textarea
                  placeholder="Deskripsikan kebutuhan Anda..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full h-24"
                />
              </div>

              <Button
                onClick={() => handleWhatsAppClick()}
                className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Mengirim..." : "Hubungi via WhatsApp"}
                <MessageCircle className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Kenapa Memilih Kami?</h2>
            <p className="text-xl text-gray-600">Kami memberikan solusi terbaik untuk kebutuhan advertising Anda</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <Card key={idx} className="p-8 hover:shadow-lg transition-shadow">
                  <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Portfolio Kami</h2>
            <p className="text-xl text-gray-600">Beberapa contoh karya profesional yang telah kami kerjakan</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {portfolioItems.map((item, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-semibold">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Jangan Tunggu Lagi!</h2>
          <p className="text-xl mb-8 text-green-50">
            Hubungi kami sekarang dan dapatkan konsultasi gratis untuk kebutuhan signage Anda.
          </p>
          <Button
            onClick={() => handleWhatsAppClick()}
            className="bg-white text-green-600 hover:bg-gray-100 text-lg py-6 px-12 font-semibold"
            disabled={isSubmitting}
          >
            Chat Sekarang via WhatsApp
            <MessageCircle className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">ProSignage</h3>
              <p className="text-sm">Spesialis jasa pembuatan signage, neon box, dan huruf timbul berkualitas tinggi.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Signage Akrilik</a></li>
                <li><a href="#" className="hover:text-white transition">Neon Box</a></li>
                <li><a href="#" className="hover:text-white transition">Huruf Timbul</a></li>
                <li><a href="#" className="hover:text-white transition">Laser Cutting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm">
                <li>WhatsApp: +62 812 345 678</li>
                <li>Email: info@prosignage.com</li>
                <li>Jam Operasional: 08:00 - 17:00</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Lokasi</h4>
              <p className="text-sm">
                Jl. Industri No. 123<br />
                Jakarta, Indonesia<br />
                12345
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 ProSignage. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
