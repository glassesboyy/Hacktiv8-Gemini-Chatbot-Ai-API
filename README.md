# Gemini AI Chatbot

Aplikasi chatbot AI modern yang menggunakan Google Gemini AI API dengan antarmuka web yang responsif dan user-friendly.

## Deskripsi Project

Proyek ini dibuat sebagai bagian dari pelatihan "AI for IT Developer by Hacktiv8 - Batch 13" dengan nama materi "AI Productivity and AI API Integration for Developers"

Aplikasi ini merupakan chatbot AI yang dibangun menggunakan Node.js dan Express.js sebagai backend, serta HTML, CSS, dan JavaScript untuk frontend. Chatbot ini mengintegrasikan Google Gemini AI untuk memberikan respons yang cerdas dan kontekstual kepada pengguna.

## Fitur Utama

- 🤖 **AI-Powered Chat**: Menggunakan Google Gemini 2.5 Flash model untuk respons yang cerdas
- 💬 **Real-time Messaging**: Interface chat yang responsif dengan update real-time
- 🎨 **Modern UI/UX**: Desain yang clean dan modern dengan gradient styling
- 📱 **Responsive Design**: Tampilan yang optimal di berbagai ukuran layar
- ⚡ **Fast Performance**: Response time yang cepat dengan loading indicators
- 🔧 **Error Handling**: Penanganan error yang comprehensive
- 🌐 **CORS Support**: Dukungan untuk cross-origin requests

## Teknologi yang Digunakan

### Backend

- **Node.js**: Runtime JavaScript
- **Express.js**: Web framework untuk Node.js
- **Google GenAI**: Library untuk integrasi dengan Google Gemini AI
- **dotenv**: Manajemen environment variables
- **cors**: Middleware untuk handling CORS

### Frontend

- **HTML5**: Struktur markup modern
- **CSS3**: Styling dengan gradient dan responsive design
- **Vanilla JavaScript**: Logic frontend tanpa framework tambahan

### Tools & Dependencies

- **ES Modules**: Menggunakan ES6 module syntax
- **Modern JavaScript**: Async/await, destructuring, dan modern JS features

## Struktur Project

```
hacktiv8-chatbot-ai/
├── index.js              # Server utama dan API endpoints
├── package.json          # Dependencies dan scripts
├── README.md            # Dokumentasi project
├── .env                 # Environment variables (tidak di-commit)
└── public/              # Static files untuk frontend
    ├── index.html       # Halaman utama aplikasi
    ├── script.js        # Logic JavaScript frontend
    └── style.css        # Styling CSS
```

## Setup dan Instalasi

### Prerequisites

- Node.js (versi 18 atau lebih baru)
- npm atau yarn
- Google Gemini API key

### Langkah Instalasi

1. **Clone repository**

   ```bash
   git clone <repository-url>
   cd hacktiv8-chatbot-ai
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   Buat file `.env` di root directory:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

4. **Jalankan aplikasi**

   ```bash
   node index.js
   ```

5. **Akses aplikasi**

   Buka browser dan akses: `http://localhost:3000`

## Konfigurasi API

### Google Gemini AI Setup

1. Kunjungi [Google AI Studio](https://makersuite.google.com/)
2. Buat API key baru
3. Copy API key ke file `.env`

### Environment Variables

| Variable         | Deskripsi                      | Default  |
| ---------------- | ------------------------------ | -------- |
| `GEMINI_API_KEY` | API key untuk Google Gemini AI | Required |
| `PORT`           | Port untuk menjalankan server  | 3000     |

## API Endpoints

### POST /api/chat

Endpoint untuk mengirim pesan ke AI dan menerima respons.

**Request Body:**

```json
{
  "messages": [
    {
      "role": "user",
      "content": "Hello, how are you?"
    }
  ]
}
```

**Response:**

```json
{
  "result": "AI response text here"
}
```

**Error Response:**

```json
{
  "error": "Error message"
}
```

## Cara Penggunaan

1. **Memulai Percakapan**

   - Buka aplikasi di browser
   - Ketik pesan di input field
   - Tekan Enter atau klik tombol "Send"

2. **Interaksi dengan AI**

   - AI akan memberikan respons dalam format yang mudah dibaca
   - Mendukung text formatting (bold, italic, lists)
   - Respons akan ditampilkan dengan real-time

3. **Features Interface**
   - Loading indicator saat AI sedang memproses
   - Scroll otomatis ke pesan terbaru
   - Responsive design untuk mobile dan desktop

## Arsitektur Aplikasi

### Backend Architecture

```
Client Request → Express Router → Google GenAI → Response Processing → Client Response
```

### Frontend Architecture

```
User Input → Form Handler → Fetch API → DOM Update → UI Refresh
```

### Data Flow

1. User mengetik pesan di interface
2. JavaScript mengirim POST request ke `/api/chat`
3. Express server menerima request dan meneruskan ke Google GenAI
4. AI memproses dan mengembalikan respons
5. Server memformat respons dan mengirim kembali ke client
6. Frontend menampilkan respons dengan formatting yang sesuai

## Fitur Frontend

### Message Formatting

- **Bold text**: `**text**` → **text**
- **Italic text**: `*text*` → _text_
- **Numbered lists**: Otomatis dikonversi ke `<ol>`
- **Bullet lists**: Otomatis dikonversi ke `<ul>`

### UI Components

- Chat container dengan scrollable area
- Input form dengan validation
- Loading states dan error handling
- Responsive navigation

### CSS Features

- CSS Grid dan Flexbox untuk layout
- CSS Custom Properties untuk theming
- Smooth transitions dan animations
- Mobile-first responsive design

## Development

### Menjalankan dalam Development Mode

```bash
# Install nodemon untuk auto-reload
npm install -g nodemon

# Jalankan dengan nodemon
nodemon index.js
```

### Code Structure

#### Backend (`index.js`)

- Server setup dengan Express
- CORS configuration
- API route handling
- Error management
- Google GenAI integration

#### Frontend (`public/script.js`)

- Event handling untuk form submission
- API communication dengan fetch
- DOM manipulation untuk chat interface
- Message formatting dan parsing

#### Styling (`public/style.css`)

- Modern CSS dengan custom properties
- Responsive breakpoints
- Component-based styling
- Accessibility considerations

## Troubleshooting

### Common Issues

1. **Server tidak bisa start**

   - Pastikan PORT tidak digunakan aplikasi lain
   - Check environment variables sudah di-set dengan benar

2. **API key error**

   - Verifikasi GEMINI_API_KEY di file `.env`
   - Pastikan API key masih aktif dan valid

3. **CORS error**

   - Server sudah menggunakan cors middleware
   - Pastikan request dari domain yang benar

4. **Frontend tidak bisa connect**
   - Check console browser untuk error details
   - Verifikasi URL endpoint API

### Debug Mode

```bash
# Jalankan dengan debug logging
DEBUG=* node index.js
```

## Deployment

### Local Deployment

Aplikasi sudah siap untuk deployment ke berbagai platform:

### Environment Setup untuk Production

```env
NODE_ENV=production
GEMINI_API_KEY=your_production_api_key
PORT=3000
```

### Build dan Run

```bash
npm install --production
node index.js
```

---

**Credit:**
Proyek ini dibuat oleh Teguh Surya Zulfikar | Email: suryazulfikar22@gmail.com
