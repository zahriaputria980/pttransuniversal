import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Semua field harus diisi' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK for notification/email processing
    const zai = await ZAI.create()

    // Create a professional notification message
    const notificationMessage = `
PESAN BARU DARI WEBSITE PT TRANS UNIVERSAL SEJAHTERA

Detail Pengirim:
- Nama: ${name}
- Email: ${email}
- Subjek: ${subject}
- Waktu: ${new Date().toLocaleString('id-ID', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  })}

Pesan:
${message}

---
Ini adalah pesan otomatis dari form kontak website PT TRANS UNIVERSAL SEJAHTERA.
Silakan segera follow up dengan pelanggan potensial ini.
    `

    // Process the contact message (you could integrate with email service here)
    // For now, we'll log it and create a summary
    console.log('Contact Form Submission:', {
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString()
    })

    // Generate a summary and categorize the inquiry using AI
    const categorization = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Anda adalah asisten AI untuk perusahaan logistik PT TRANS UNIVERSAL SEJAHTERA. Kategorikan pesan masuk berdasarkan jenis layanan yang dibutuhkan: cargo udara, cargo laut, cargo darat, customs clearance, harga, atau lainnya. Berikan juga prioritas (tinggi, sedang, rendah) berdasarkan urgensi pesan.'
        },
        {
          role: 'user',
          content: `Subjek: ${subject}\n\nPesan: ${message}\n\nKategorikan dan berikan prioritas untuk pesan ini.`
        }
      ],
      max_tokens: 150,
      temperature: 0.3
    })

    const aiResponse = categorization.choices[0]?.message?.content || 'Tidak dapat mengategorikan'

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Pesan Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda.',
      category: aiResponse,
      reference: `CUS-${Date.now()}`
    })

  } catch (error) {
    console.error('Contact form error:', error)
    
    return NextResponse.json(
      { 
        error: 'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi atau hubungi langsung ke 0877-2988-7821.' 
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API endpoint untuk form kontak PT TRANS UNIVERSAL SEJAHTERA',
    method: 'POST',
    fields: ['name', 'email', 'subject', 'message']
  })
}