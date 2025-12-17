'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, MapPin, Clock, Plane, Ship, Truck, Package, Globe, Shield, Users, ArrowRight, CheckCircle, BarChart, TrendingUp, Send, CheckCircle as CheckIcon } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setSubmitMessage(data.message || 'Pesan berhasil dikirim!')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitStatus('error')
        setSubmitMessage(data.error || 'Terjadi kesalahan. Silakan coba lagi.')
      }
    } catch (error) {
      setSubmitStatus('error')
      setSubmitMessage('Terjadi kesalahan jaringan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <img src="/logo.png" alt="PT TRANS UNIVERSAL SEJAHTERA" className="h-10 w-auto" />
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  PT TRANS UNIVERSAL SEJAHTERA
                </h1>
                <p className="text-xs text-gray-600">Logistics & Cargo Solutions</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Beranda</Link>
              <Link href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Tentang</Link>
              <Link href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Layanan</Link>
              <Link href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Kontak</Link>
              <Link href="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Privacy</Link>
              <Link href="/terms" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Terms</Link>
            </div>
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 opacity-90"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              PT TRANS UNIVERSAL SEJAHTERA
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Solusi Logistik & Kargo Terpercaya untuk Bisnis Anda
            </p>
            <p className="text-lg mb-12 text-blue-50 max-w-2xl mx-auto">
              Menghubungkan bisnis Anda ke seluruh dunia dengan layanan logistik profesional, 
              pengiriman tepat waktu, dan solusi kargo terintegrasi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg">
                Mulai Sekarang
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, label: "Negara Terlayani", value: "50+" },
              { icon: Package, label: "Pengiriman/Bulan", value: "10,000+" },
              { icon: Users, label: "Pelanggan Puas", value: "5,000+" },
              { icon: Shield, label: "Keamanan Terjamin", value: "100%" }
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-0">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang Perusahaan Kami</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                PT TRANS UNIVERSAL SEJAHTERA adalah mitra logistik terpercaya yang 
                menyediakan solusi pengiriman kargo profesional dan terintegrasi.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Mengapa Memilih Kami?</h3>
                <div className="space-y-4">
                  {[
                    "Layanan logistik terintegrasi dari udara, laut, darat",
                    "Jaringan global dengan coverage 50+ negara",
                    "Teknologi tracking real-time untuk semua pengiriman",
                    "Tim profesional dengan pengalaman puluhan tahun",
                    "Harga kompetitif dengan layanan premium"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <Card className="p-8 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
                <CardContent className="p-0">
                  <MapPin className="w-12 h-12 mb-4" />
                  <h4 className="text-xl font-bold mb-4">Kantor Pusat</h4>
                  <div className="space-y-3 text-blue-50">
                    <p><strong>Gedung GATRANS</strong></p>
                    <p>Area Kargo Bandara Soekarno-Hatta</p>
                    <p>Jl. Cengkareng Golf Club, Kel. Pajang</p>
                    <p>Kec. Benda, Kota Tangerang, Banten</p>
                    <p>Kode Pos: 15125</p>
                    <div className="pt-4 space-y-2">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>0877-2988-7821</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>info@transuniversal.co.id</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Layanan Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solusi logistik lengkap untuk memenuhi kebutuhan bisnis Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Plane,
                title: "Cargo Udara",
                description: "Pengiriman cepat via udara untuk dokumen dan paket penting dengan jaringan maskapai terpercaya.",
                features: ["Door to door service", "Real-time tracking", "Asuransi pengiriman"]
              },
              {
                icon: Ship,
                title: "Cargo Laut",
                description: "Solusi pengiriman ekonomis untuk barang dalam jumlah besar dengan container penuh atau shared.",
                features: ["FCL & LCL service", "Customs clearance", "Port to port delivery"]
              },
              {
                icon: Truck,
                title: "Cargo Darat",
                description: "Distribusi barang darat yang efisien untuk pengiriman dalam kota maupun antar kota.",
                features: ["Fleet modern", "GPS tracking", "24/7 monitoring"]
              }
            ].map((service, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
                <CardContent className="p-0">
                  <service.icon className="w-16 h-16 mb-6 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                    Pelajari Lebih Lanjut
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Siap Mengirim Barang ke Seluruh Dunia?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Bergabunglah dengan ribuan pelanggan yang mempercayakan pengiriman mereka kepada kami
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg">
                Dapatkan Penawaran
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
                Hubungi Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
              <p className="text-xl text-gray-600">
                Tim kami siap membantu kebutuhan logistik Anda 24/7
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Telepon</h4>
                      <p className="text-gray-600">0877-2988-7821</p>
                      <p className="text-sm text-gray-500">Senin - Sabtu, 08:00 - 18:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <p className="text-gray-600">info@transuniversal.co.id</p>
                      <p className="text-sm text-gray-500">support@transuniversal.co.id</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Alamat Kantor</h4>
                      <p className="text-gray-600">
                        Gedung GATRANS, Area Kargo Bandara Soekarno-Hatta<br />
                        Jl. Cengkareng Golf Club, Kel. Pajang<br />
                        Kec. Benda, Kota Tangerang, Banten 15125
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Jam Operasional</h4>
                      <p className="text-gray-600">
                        Senin - Jumat: 08:00 - 18:00<br />
                        Sabtu: 08:00 - 15:00<br />
                        Minggu & Hari Libur: Tutup
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Card className="p-8">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Kirim Pesan</h3>
                  
                  {submitStatus === 'success' && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <CheckIcon className="w-5 h-5 text-green-600" />
                        <p className="text-green-800">{submitMessage}</p>
                      </div>
                    </div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-800">{submitMessage}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subjek</label>
                      <input 
                        type="text" 
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                      <textarea 
                        rows={4} 
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      ></textarea>
                    </div>
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Mengirim...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Send className="w-4 h-4" />
                          <span>Kirim Pesan</span>
                        </div>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/logo.png" alt="PT TRANS UNIVERSAL SEJAHTERA" className="h-8 w-auto" />
                <h3 className="text-lg font-bold">PT TRANS UNIVERSAL SEJAHTERA</h3>
              </div>
              <p className="text-gray-400">
                Solusi logistik terpercaya untuk menghubungkan bisnis Anda ke seluruh dunia.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white transition-colors">Cargo Udara</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Cargo Laut</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Cargo Darat</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Customs Clearance</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#about" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors">Layanan</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>0877-2988-7821</li>
                <li>info@transuniversal.co.id</li>
                <li>Gedung GATRANS, Bandara Soetta</li>
                <li>Tangerang, Banten 15125</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PT TRANS UNIVERSAL SEJAHTERA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}