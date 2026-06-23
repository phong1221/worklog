# 📋 Báo Cáo Thực Tập – Đặng Quang Phong

> **Website báo cáo thực tập tại Amazon Web Services Vietnam**  
> Chương trình: First Cloud AI Journey · Workforce Bootcamp  
> Thời gian: 12/08/2025 – 07/10/2025 (8 tuần)

[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![AWS](https://img.shields.io/badge/Amazon_AWS-FF9900?style=flat&logo=amazonaws&logoColor=white)](https://aws.amazon.com)

---

## 🌐 Giới Thiệu

Đây là website tài liệu kỹ thuật dạng **static HTML** ghi lại toàn bộ hành trình thực tập 8 tuần tại **Công ty TNHH Amazon Web Services Viet Nam** trong khuôn khổ chương trình **First Cloud AI Journey – Workforce Bootcamp**. Website được thiết kế theo phong cách documentation chuyên nghiệp với layout 3 cột, hỗ trợ đa ngôn ngữ Việt/Anh.

### Thông Tin Sinh Viên

| Trường | Giá trị |
|--------|---------|
| **Họ tên** | Đặng Quang Phong |
| **Lớp** | DCT1221 |
| **Trường** | Đại học Sài Gòn |
| **Chuyên ngành** | Kỹ thuật phần mềm |
| **Email** | quangphong4321@gmail.com |
| **Điện thoại** | 0941 354 084 |
| **Công ty thực tập** | Công ty TNHH Amazon Web Services Viet Nam |
| **Thời gian** | 12/08/2025 – 07/10/2025 |

---

## 📁 Cấu Trúc Dự Án

```
internship-report/
│
├── index.html                  # Trang chủ (thông tin sinh viên, danh sách chương)
│
├── css/
│   ├── main.css                # CSS gốc: layout, biến màu, typography
│   ├── sidebar.css             # Sidebar điều hướng
│   ├── components.css          # UI components: cards, badges, timeline, notices...
│   └── responsive.css          # Media queries responsive
│
├── js/
│   ├── nav-data.js             # Cấu trúc điều hướng toàn trang (SITE_NAV tree)
│   ├── main.js                 # Logic chính: sidebar, breadcrumb, bottom-nav, lightbox
│   ├── i18n.js                 # Hệ thống đa ngôn ngữ VI/EN
│   ├── toc.js                  # Tự động sinh mục lục trang (Table of Contents)
│   └── search.js               # Tìm kiếm toàn trang
│
├── images/
│   ├── avatar.jpg              # Ảnh sinh viên
│   └── logo.png                # Logo AWS (dùng trong sidebar)
│
├── pages/
│   ├── 1-worklog/              # Chương 1: Nhật ký công việc 8 tuần
│   │   ├── index.html          # Tổng quan worklog + timeline + chapter cards
│   │   ├── week1.html          # Tuần 1: Onboarding
│   │   ├── week2.html          # Tuần 2: IAM & Amazon S3
│   │   ├── week3.html          # Tuần 3: VPC & Networking
│   │   ├── week4.html          # Tuần 4: RDS & Database
│   │   ├── week5.html          # Tuần 5: Lambda & Serverless
│   │   ├── week6.html          # Tuần 6: CloudFormation & IaC
│   │   ├── week7.html          # Tuần 7: Workshop Preparation
│   │   └── week8.html          # Tuần 8: Workshop Execution
│   │
│   ├── 2-proposal/             # Chương 2: Đề xuất dự án VPC Endpoints
│   ├── 3-blogs/                # Chương 3: Bài viết kỹ thuật
│   │   ├── index.html
│   │   ├── blog1.html          # VPC Endpoints – Bảo mật truy cập S3
│   │   ├── blog2.html          # IAM Best Practices – Least Privilege
│   │   └── blog3.html          # AWS Lambda – Serverless cho người mới
│   │
│   ├── 4-events/               # Chương 4: Sự kiện đã tham gia
│   │   ├── index.html
│   │   ├── event1.html         # AWS Study Group Meetup October 2025
│   │   └── event2.html         # First Cloud AI Journey Demo Day
│   │
│   ├── 5-workshop/             # Chương 5: Workshop kỹ thuật
│   │   ├── index.html
│   │   ├── overview.html       # Tổng quan workshop
│   │   ├── prerequisites.html  # Yêu cầu trước khi bắt đầu
│   │   ├── lab-step1.html      # Bước 1: Tạo VPC
│   │   ├── lab-step2.html      # Bước 2: Gateway Endpoint
│   │   ├── lab-step3.html      # Bước 3: Interface Endpoint
│   │   ├── lab-step4.html      # Bước 4: Kiểm tra & Endpoint Policy
│   │   └── cleanup.html        # Dọn dẹp tài nguyên
│   │
│   ├── 6-self-evaluation/      # Chương 6: Tự đánh giá
│   └── 7-feedback/             # Chương 7: Chia sẻ & Phản hồi
│
├── gen_weeks.py                # Script Python tự động sinh week1–12.html
├── gen_pages.py                # Script Python tự động sinh các trang còn lại
└── generate_weeks.ps1          # Script PowerShell tương đương gen_weeks.py
```

---

## ✨ Tính Năng

| Tính năng | Mô tả |
|-----------|-------|
| **Layout 3 cột** | Sidebar trái – Nội dung chính – TOC phải |
| **Đa ngôn ngữ VI/EN** | Toggle VI/EN, tự động dịch toàn bộ nhãn giao diện |
| **Điều hướng thông minh** | Sidebar collapsible, breadcrumb tự động, nút Trước/Sau |
| **Mục lục tự động (TOC)** | Sinh từ các thẻ `<h2>`, sticky scroll tracking |
| **Tìm kiếm toàn trang** | Full-text search trên tất cả pages |
| **Code highlighting** | Tích hợp Highlight.js (atom-one-dark theme) |
| **Reading progress bar** | Thanh tiến trình đọc bài ở đầu trang |
| **Image lightbox** | Click ảnh để phóng to |
| **Responsive** | Tối ưu cho mobile, tablet, desktop |

---

## 📚 Nội Dung 8 Tuần Thực Tập

| Tuần | Chủ đề | Kiến thức chính |
|------|--------|-----------------|
| Tuần 1 | Onboarding | AWS IAM, CLI, Cloud concepts |
| Tuần 2 | IAM & Amazon S3 | IAM Policy, S3 security, Least privilege |
| Tuần 3 | VPC & Networking | VPC architecture, Subnet design, Network security |
| Tuần 4 | RDS & Database | RDS, Multi-AZ, Read Replicas, Aurora |
| Tuần 5 | Lambda & Serverless | Serverless patterns, Cold start, Event-driven |
| Tuần 6 | CloudFormation & IaC | IaC best practices, Stack lifecycle |
| Tuần 7 | Workshop Preparation | VPC Endpoints, PrivateLink, Endpoint policies |
| Tuần 8 | Workshop Execution | Workshop facilitation, Public speaking |

---

## 🚀 Hướng Dẫn Chạy

Website là **pure static HTML** – không cần build hay cài dependencies.

### Cách 1: Mở trực tiếp (không cần server)

```bash
# Double-click file hoặc mở bằng trình duyệt
open d:\Workshop\internship-report\index.html
```

> ⚠️ Một số tính năng (search, JS modules) có thể bị giới hạn do CORS khi mở trực tiếp bằng `file://`.

### Cách 2: Dùng Python HTTP Server (khuyên dùng)

```bash
cd d:\Workshop\internship-report
python -m http.server 8080
# Truy cập: http://localhost:8080
```

### Cách 3: Dùng Node.js serve

```bash
npx serve d:\Workshop\internship-report
# Truy cập: http://localhost:3000
```

### Cách 4: VS Code Live Server

Cài extension **Live Server**, chuột phải vào `index.html` → **Open with Live Server**.

---

## 🛠️ Scripts Tự Động Sinh Trang

Dự án có sẵn các script để tái tạo nhanh các trang HTML:

### `gen_weeks.py` – Sinh các trang worklog tuần

```bash
python gen_weeks.py
# Tạo: week1.html, week2.html, ..., week8.html trong pages/1-worklog/
```

### `gen_pages.py` – Sinh các trang còn lại (blogs, events, v.v.)

```bash
python gen_pages.py
# Tạo: blogs (3 bài), events (2 sự kiện), v.v.
```

### `generate_weeks.ps1` – PowerShell (Windows)

```powershell
.\generate_weeks.ps1
```

> **Yêu cầu:** Python 3.x (không cần cài thêm thư viện)

---

## 🏗️ Kiến Trúc Kỹ Thuật

### Frontend Stack

- **HTML5** – Semantic markup, SEO meta tags
- **Vanilla CSS** – CSS Variables, Flexbox, Grid, animations
- **Vanilla JavaScript** – Không dùng framework, không dependencies ngoài Highlight.js

### Hệ Thống Điều Hướng (`nav-data.js`)

Toàn bộ cấu trúc trang được định nghĩa trong `SITE_NAV` tree. Sidebar, breadcrumb, và nút Trước/Sau đều được sinh động từ cấu trúc này – chỉ cần sửa một chỗ để cập nhật toàn bộ site.

```javascript
window.SITE_NAV = [
  { id: 'worklog', path: '...', children: [
    { id: 'week1', path: '...' },
    // ...
  ]},
  // ...
];
```

### Hệ Thống Đa Ngôn Ngữ (`i18n.js`)

Nhãn giao diện được khai báo bằng `data-i18n="key"` trên HTML element. File `i18n.js` chứa bản dịch VI/EN và tự động áp dụng khi người dùng toggle ngôn ngữ.

---

## 📝 Dự Án Workshop

Workshop chính trong kỳ thực tập:

> **"Secure Hybrid Access to Amazon S3 using VPC Endpoints"**

- **Mục tiêu:** Truy cập S3 từ EC2 trong private subnet mà không đi qua public Internet
- **Công nghệ:** VPC Gateway Endpoint, Interface Endpoint (PrivateLink), Endpoint Policies
- **Demo Day:** First Cloud AI Journey Demo Day, đánh giá **4.5/5** từ panel AWS experts

---

## 📄 License

Dự án này được tạo với mục đích học tập và báo cáo thực tập. Mọi nội dung kỹ thuật tham khảo từ [AWS Documentation](https://docs.aws.amazon.com).

---

<p align="center">
  Made with ❤️ by <strong>Đặng Quang Phong</strong> · AWS Intern 2025
</p>
