import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { FileText, ArrowLeft, CheckCircle, AlertCircle, Scale, Users } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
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
                <FileText className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Syarat dan Ketentuan
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Syarat dan ketentuan penggunaan layanan PT TRANS UNIVERSAL SEJAHTERA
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
                  <CheckCircle className="w-6 h-6 mr-3 text-blue-600" />
                  Pendahuluan
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    Selamat datang di PT TRANS UNIVERSAL SEJAHTERA. Syarat dan Ketentuan ini mengatur penggunaan 
                    layanan logistik dan kargo yang kami sediakan. Dengan menggunakan layanan kami, Anda setuju 
                    untuk terikat oleh syarat dan ketentuan ini.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, 
                    Anda tidak boleh menggunakan layanan kami.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Service Terms */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Users className="w-6 h-6 mr-3 text-blue-600" />
                  Ketentuan Layanan
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Eligibilitas</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Usia minimal 18 tahun atau memiliki persetujuan orang tua/wali</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Memiliki kapasitas hukum untuk mengikat kontrak</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Menyediakan informasi yang akurat dan lengkap</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Pendaftaran Akun</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Wajib menyediakan informasi yang valid dan terkini</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span> Bertanggung jawab atas keamanan akun dan password</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span> Segera memberitahu kami jika ada penggunaan yang tidak sah</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Penggunaan Layanan</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Layanan hanya untuk tujuan yang sah dan legal</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Dilarang mengirim barang ilegal atau terlarang</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Mematuhi semua peraturan bea cukai dan ekspor-impor</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Terms */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Ketentuan Pembayaran</h2>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Metode Pembayaran</h3>
                    <p>Kami menerima berbagai metode pembayaran:</p>
                    <ul className="mt-2 space-y-1 ml-4">
                      <li>• Transfer bank ke rekening perusahaan</li>
                      <li>• Kartu kredit/debit (Visa, Mastercard)</li>
                      <li>• E-wallet yang tersedia</li>
                      <li>• Pembayaran tunai di kantor</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Syarat Pembayaran</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Pembayaran harus dilakukan sebelum pengiriman untuk pelanggan baru</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Pelanggan korporat dapat mengajukan kredit term</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>Biaya tambahan mungkin berlaku untuk pembayaran tertunda</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Refund dan Pengembalian</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Refund diproses sesuai dengan kebijakan masing-masing layanan</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Biaya administrasi mungkin berlaku untuk pembatalan</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Refund akan diproses dalam 7-14 hari kerja</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Liability */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertCircle className="w-6 h-6 mr-3 text-blue-600" />
                  Batasan Tanggung Jawab
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    PT TRANS UNIVERSAL SEJAHTERA tidak bertanggung jawab atas:
                  </p>
                  <ul className="space-y-3 ml-4">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">⚠️</span>
                      <span>Keterlambatan pengiriman yang disebabkan oleh force majeure (bencana alam, perang, kerusuhan, dll)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">⚠️</span>
                      <span>Kerusakan atau kehilangan barang karena packaging yang tidak memadai dari pengirim</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">⚠️</span>
                      <span>Barang yang dilarang atau ilegal yang disita oleh pihak berwenang</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">⚠️</span>
                      <span>Kerugian tidak langsung, konsekuensial, atau hukuman</span>
                    </li>
                  </ul>
                  
                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Asuransi:</strong> Kami menawarkan asuransi opsional untuk melindungi nilai barang Anda. 
                      Klaim asuransi akan diproses sesuai dengan syarat dan ketentuan polis asuransi yang berlaku.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Scale className="w-6 h-6 mr-3 text-blue-600" />
                  Hak Kekayaan Intelektual
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Semua konten, materi, dan merek dagang di website dan layanan kami adalah milik PT TRANS UNIVERSAL SEJAHTERA 
                    atau dilisensikan kepada kami.
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Dilarang mengcopy, mendistribusikan, atau menggunakan materi kami tanpa izin tertulis</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Logo dan merek dagang adalah hak milik eksklusif PT TRANS UNIVERSAL SEJAHTERA</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Pelanggaran hak kekayaan intelektual akan ditindak sesuai hukum yang berlaku</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Pemutusan Layanan</h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Kami berhak untuk menghentikan atau menangguhkan layanan Anda jika:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Anda melanggar syarat dan ketentuan ini</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Anda menggunakan layanan untuk aktivitas ilegal</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Anda tidak membayar biaya layanan yang terutang</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Diperlukan untuk kepatuhan hukum atau regulasi</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Governing Law */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hukum yang Berlaku</h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Syarat dan ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. 
                    Setiap sengketa yang timbul dari atau berkaitan dengan syarat dan ketentuan ini akan diselesaikan melalui:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">1.</span>
                      <span>Negosiasi damai antara para pihak</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">2.</span>
                      <span>Mediasi atau arbitrase jika negosiasi gagal</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">3.</span>
                      <span>Pengadilan negeri Tangerang sebagai yurisdiksi eksklusif</span>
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
                  Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan kami, 
                  silakan hubungi kami:
                </p>
                <div className="space-y-3 text-blue-50">
                  <p><strong>Email:</strong> legal@transuniversal.co.id</p>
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