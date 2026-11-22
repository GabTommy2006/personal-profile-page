# Personal Profile Page — Hoàng Phúc Hưng (Gabriel Tommy)

[Tiếng Việt](#tiếng-việt) · [English](#english)

---

## Tiếng Việt

Trang profile cá nhân của **Hoàng Phúc Hưng (Gabriel Tommy)** — sinh viên năm 3 ngành Khoa học và Kỹ thuật máy tính tại Viện Nghiên cứu và Đào tạo Việt - Anh (VN-UK), Đại học Đà Nẵng, định hướng **Full-stack Web Developer**.

### Tính năng chính
- **Giao diện hiện đại & đồng bộ thương hiệu:** Bảng màu đen – đỏ loang (`#080808`, `#8C0928`, `#C90928`, `#D20A31`), font **Google Sans**, nền lưới chuyển động kèm hạt sáng nhẹ và Sticky Header có hoạt ảnh logo `GT`.
- **Chế độ Sáng / Tối (Light / Dark Mode):** Chuyển màu mượt mà, lưu lựa chọn vào `localStorage` và không bị chớp màn hình khi tải lại.
- **Song ngữ Việt – Anh (`VI / EN`):** Chuyển đổi toàn bộ nội dung ngay lập tức không cần reload, kèm icon cờ Việt Nam / Anh.
- **Hiệu ứng tải trang từ từ:** Thanh tiến trình trên cùng, shimmer ảnh khi mạng chậm, hiện khối nối tiếp theo cuộn trang và hiệu ứng float tức thì khi rê chuột vào từng thẻ dự án.
- **Tối ưu triển khai tĩnh:** Hỗ trợ chạy trực tiếp bằng Express ở máy local và xuất bản tĩnh sang thư mục `dist/` cho Cloudflare Pages.

### Công nghệ sử dụng
- **Runtime & Server:** Node.js, Express 5
- **Template Engine:** EJS
- **Frontend:** HTML5, CSS3 (Custom Properties, Grid, Animations), Vanilla JavaScript

### Cấu trúc thư mục
```text
personal-profile-page/
├── public/
│   ├── css/style.css          # Toàn bộ giao diện, chế độ Sáng/Tối & hoạt ảnh
│   ├── images/                # Avatar (avatar.jpg) & favicon (favicon.svg)
│   └── js/navigation.js       # Điều hướng, Sáng/Tối, song ngữ VI/EN & hiệu ứng tải
├── src/
│   ├── app.js                 # Express server chạy ở môi trường local
│   ├── build.js               # Script xuất HTML tĩnh + tài nguyên ra thư mục dist/
│   ├── data/profile.js        # Dữ liệu cá nhân, kỹ năng, dự án (VI & EN)
│   └── views/index.ejs        # Template giao diện chính
└── package.json
```

### Chạy dự án trên máy cá nhân
```bash
# Cài đặt thư viện
npm install

# Chạy chế độ phát triển (tự khởi động lại khi sửa code)
npm run dev

# Hoặc chạy chế độ thường
npm start
```
Mở trình duyệt tại `http://localhost:3000`.

### Build & Deploy lên Cloudflare Pages
```bash
npm run build
```
Khi kết nối repo trên **Cloudflare Pages**, cấu hình:
- **Build command:** `npm run build`
- **Build output directory:** `dist`

---

## English

Personal portfolio page for **Hoàng Phúc Hưng (Gabriel Tommy)** — a 3rd-year Computer Science & Engineering student at the VN-UK Institute for Research and Executive Education, The University of Danang, focusing on **Full-stack Web Development**.

### Key Features
- **Cohesive Brand UI:** Noir-crimson palette (`#080808`, `#8C0928`, `#C90928`, `#D20A31`), **Google Sans** typography, subtle animated grid background with ambient glow, and a sticky header with an animated `GT` monogram.
- **Light / Dark Mode:** Smooth theme transitions persisted in `localStorage` with no flash on reload.
- **Bilingual (`VI / EN`):** Instant Vietnamese ↔ English switching with Vietnam / UK SVG flag icons and persisted preference.
- **Progressive Loading & Micro-interactions:** Top progress bar, image shimmer for slow networks, staggered scroll reveals, and instant hover-float project cards (respects `prefers-reduced-motion`).
- **Static Deployment Ready:** Express + EJS for local development, plus a lightweight static build script outputting to `dist/` for Cloudflare Pages.

### Tech Stack
- **Runtime & Server:** Node.js, Express 5
- **Template Engine:** EJS
- **Frontend:** HTML5, CSS3 (Custom Properties, Grid, Animations), Vanilla JavaScript

### Getting Started
```bash
# Install dependencies
npm install

# Run in watch mode (auto-restarts on file changes)
npm run dev

# Or run normally
npm start
```
Open `http://localhost:3000` in your browser.

### Build & Deploy to Cloudflare Pages
```bash
npm run build
```
When connecting this repository to **Cloudflare Pages**, set:
- **Build command:** `npm run build`
- **Build output directory:** `dist`

### Contact
- **Email:** hungmc.060606@gmail.com
- **GitHub:** [@GabTommy2006](https://github.com/GabTommy2006)
