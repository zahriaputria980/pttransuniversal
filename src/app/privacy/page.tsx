import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Shield, ArrowLeft, Lock, Eye, Database, UserCheck } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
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
            <Link href="/">
              <Button variant="outline" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full">
                <Shield className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Kebijakan Privasi
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              PT TRANS UNIVERSAL SEJAHTERA berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content Cards */}
          <div className="space-y-8">
            {/* Introduction */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Eye className="w-6 h-6 mr-3 text-blue-600" />
                  Pendahuluan
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    Selamat datang di PT TRANS UNIVERSAL SEJAHTERA. Kami menghargai kepercayaan Anda dalam menggunakan layanan logistik dan kargo kami. 
                    Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda 
                    ketika Anda menggunakan website dan layanan kami.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    Dengan menggunakan layanan kami, Anda setuju dengan praktik-praktik yang dijelaskan dalam kebijakan ini.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Data Collection */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Database className="w-6 h-6 mr-3 text-blue-600" />
                  Informasi yang Kami Kumpulkan
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Informasi Pribadi</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Nama lengkap, alamat email, nomor telepon</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Alamat pengiriman dan penagihan</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Informasi perusahaan (jika applicable)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Dokumen identifikasi untuk keperluan customs clearance</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Informasi Layanan</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Detail pengiriman (asal, tujuan, berat, dimensi)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Tracking number dan status pengiriman</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Riwayat transaksi dan pembayaran</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Informasi Teknis</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Alamat IP dan jenis browser</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Cookies dan data tracking</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Informasi penggunaan website</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Usage */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <UserCheck className="w-6 h-6 mr-3 text-blue-600" />
                  Penggunaan Informasi
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Kami menggunakan informasi yang dikumpulkan untuk:
                  </p>
                  <ul className="space-y-3 ml-4">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <div>
                        <strong>Menyediakan Layanan:</strong> Memproses pengiriman, tracking, dan dokumentasi customs
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <div>
                        <strong>Komunikasi:</strong> Mengirimkan konfirmasi, update status, dan informasi layanan
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <div>
                        <strong>Penagihan:</strong> Memproses pembayaran dan mengirimkan invoice
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <div>
                        <strong>Penyempurnaan Layanan:</strong> Menganalisis data untuk meningkatkan kualitas layanan
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <div>
                        <strong>Keamanan:</strong> Mendeteksi dan mencegah aktivitas fraud
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <div>
                        <strong>Legal Compliance:</strong> Memenuhi kewajiban hukum dan regulasi
                      </div>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Protection */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Lock className="w-6 h-6 mr-3 text-blue-600" />
                  Perlindungan Data
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    PT TRANS UNIVERSAL SEJAHTERA berkomitmen untuk melindungi data pribadi Anda dengan:
                  </p>
                  <ul className="space-y-3 ml-4">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">🔒</span>
                      <span>Enkripsi data selama transmisi dan penyimpanan</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">🔒</span>
                      <span>Akses terbatas untuk authorized personnel</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">🔒</span>
                      <span>Regular security audits dan updates</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">🔒</span>
                      <span>Compliance dengan standar keamanan industri</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda</h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Sebagai pengguna layanan kami, Anda memiliki hak untuk:
                  </p>
                  <ul className="space-y-3 ml-4">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span><strong>Mengakses:</strong> Meminta salinan data pribadi yang kami simpan</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span><strong>Koreksi:</strong> Memperbarui informasi yang tidak akurat</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span><strong>Penghapusan:</strong> Meminta penghapusan data pribadi (dengan batasan tertentu)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span><strong>Portabilitas:</strong> Memindahkan data ke layanan lain</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span><strong>Opt-out:</strong> Menolak pemasaran dan komunikasi non-essensial</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="p-8 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold mb-4">Hubungi Kami</h2>
                <p className="text-blue-100 mb-6">
                  Jika Anda memiliki pertanyaan tentang Kebijakan Privasi kami atau ingin menggunakan hak Anda, 
                  silakan hubungi kami:
                </p>
                <div className="space-y-3 text-blue-50">
                  <p><strong>Email:</strong> privacy@transuniversal.co.id</p>
                  <p><strong>Telepon:</strong> 0877-2988-7821</p>
                  <p><strong>Alamat:</strong> Gedung GATRANS, Area Kargo Bandara Soekarno-Hatta, Tangerang 15125</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 PT TRANS UNIVERSAL SEJAHTERA. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}