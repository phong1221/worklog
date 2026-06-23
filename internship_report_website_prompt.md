# Prompt Thiết Kế Website Báo Cáo Thực Tập

---

## 📋 PROMPT CHI TIẾT ĐỂ THIẾT KẾ WEBSITE

---

### 🎯 MÔ TẢ TỔNG QUAN

Hãy thiết kế và xây dựng một **website báo cáo thực tập** dạng tài liệu kỹ thuật (documentation-style website) bằng **HTML, CSS thuần (Vanilla CSS) và JavaScript**. Website có giao diện tương tự như các nền tảng tài liệu kỹ thuật chuyên nghiệp (như GitBook, Read the Docs, Hugo Learn Theme), phù hợp để sinh viên trình bày báo cáo thực tập theo từng chương/mục có điều hướng rõ ràng.

---

### 🏗️ BỐ CỤC TỔNG THỂ (LAYOUT)

Website sử dụng bố cục **3 cột** trên màn hình lớn và responsive trên mobile:

```
+------------------+-----------------------------+------------------+
|                  |      TOP BAR (breadcrumb)   |                  |
|   LEFT SIDEBAR   |-----------------------------|   RIGHT TOC      |
|   (Navigation    |                             |   (Table of      |
|    Menu)         |      MAIN CONTENT AREA      |    Contents)     |
|                  |                             |                  |
|                  |                             |                  |
+------------------+-----------------------------+------------------+
|         BOTTOM NAVIGATION (Previous / Next buttons)              |
+------------------------------------------------------------------+
```

**Trên mobile:** Sidebar ẩn đi, có nút hamburger để toggle sidebar.

---

### 🗂️ CẤU TRÚC NỘI DUNG (7 CHƯƠNG CHÍNH)

Website gồm **1 trang chủ** và **7 chương** (sections), mỗi chương có thể có các trang con (sub-pages):

#### Trang Chủ (Homepage)
- Tiêu đề: **"Internship Report"** (hoặc "Báo cáo thực tập")
- Hiển thị **thông tin sinh viên**:
  - Họ và tên
  - Số điện thoại
  - Email
  - Trường đại học
  - Chuyên ngành
  - Lớp / Khóa học
  - Công ty thực tập
  - Vị trí thực tập
  - Thời gian thực tập (Từ ngày... đến ngày...)
- Ảnh đại diện của sinh viên (avatar)
- Danh sách liên kết đến 7 chương báo cáo

#### Chương 1: Worklog (Nhật ký công việc)
- Giới thiệu tổng quan về quá trình thực tập (khoảng 3 tháng = 12 tuần)
- Danh sách các tuần với link đến trang chi tiết từng tuần:
  - Tuần 1: Làm quen với môi trường, các dịch vụ cơ bản
  - Tuần 2 → Tuần 12: Mô tả nhiệm vụ theo từng tuần
- Mỗi trang tuần có:
  - Tiêu đề tuần
  - Mô tả chi tiết các công việc đã làm
  - (Tùy chọn) Hình ảnh minh họa

#### Chương 2: Proposal (Đề xuất dự án)
- Tiêu đề dự án đề xuất
- Các mục con:
  1. **Executive Summary** – Tóm tắt tổng quan dự án
  2. **Problem Statement** – Vấn đề gặp phải và giải pháp
  3. **Solution Architecture** – Kiến trúc hệ thống (có hình ảnh sơ đồ kiến trúc)
  4. **AWS Services Used** – Danh sách dịch vụ cloud/công nghệ sử dụng (dạng bullet list)
  5. **Technical Implementation** – Chi tiết kỹ thuật và các giai đoạn triển khai
  6. **Timeline & Milestones** – Lịch trình dự án
  7. **Budget Estimation** – Ước tính chi phí (có thể là bảng, có link tải file PDF)
  8. **Risk Assessment** – Đánh giá rủi ro (Risk Matrix dạng bảng)
  9. **Expected Outcomes** – Kết quả kỳ vọng

#### Chương 3: Blogs Posted (Bài viết đã đăng)
- Danh sách các bài blog đã viết/đăng lên cộng đồng (ví dụ: AWS Study Group)
- Mỗi blog hiển thị:
  - Tiêu đề blog (có link đến trang chi tiết)
  - Tóm tắt nội dung bài viết
- Có thể có 3+ bài blog, mỗi bài là 1 trang riêng

#### Chương 4: Events Participated (Sự kiện đã tham gia)
- Danh sách các sự kiện đã tham gia trong quá trình thực tập
- Mỗi sự kiện bao gồm:
  - Tên sự kiện
  - Ngày giờ tổ chức
  - Địa điểm (nếu có)
  - Vai trò tham gia (Người tham dự, Hỗ trợ tổ chức, Diễn giả...)
  - Mô tả nội dung sự kiện
  - Kết quả/Giá trị thu được

#### Chương 5: Workshop (Workshop đã thực hiện)
- Giới thiệu workshop kỹ thuật mà sinh viên đã tự tổ chức/thực hiện
- Cấu trúc workshop gồm các bước:
  1. **Workshop Overview** – Tổng quan
  2. **Prerequisites** – Yêu cầu trước khi bắt đầu
  3. **Lab Steps** – Các bước thực hiện lab (có thể chia thành nhiều trang con)
  4. **Bonus/Advanced** – Phần nâng cao (tùy chọn)
  5. **Clean up** – Hướng dẫn dọn dẹp tài nguyên
- Mỗi bước hướng dẫn có: tiêu đề, giải thích lý thuyết, ảnh chụp màn hình, code block

#### Chương 6: Self-Evaluation (Tự đánh giá)
- Đoạn văn mô tả tổng quát quá trình thực tập
- **Bảng tự đánh giá** (12 tiêu chí):

| STT | Tiêu chí | Mô tả | Tốt | Khá | TB |
|-----|---------|-------|-----|-----|----|
| 1 | Kiến thức chuyên môn | ... | ✅ | ☐ | ☐ |
| 2 | Khả năng học hỏi | ... | ☐ | ✅ | ☐ |
| ... | ... | ... | ... | ... | ... |

- Phần "Điểm cần cải thiện" dạng bullet list

#### Chương 7: Sharing and Feedback (Chia sẻ & Phản hồi)
- Cảm nhận và đánh giá tổng quan về chương trình thực tập
- Các mục đánh giá:
  1. Môi trường làm việc
  2. Sự hỗ trợ từ Mentor/Team Admin
  3. Tính liên quan của công việc với chuyên ngành
  4. Cơ hội học hỏi & phát triển kỹ năng
  5. Văn hóa công ty & tinh thần đội nhóm
  6. Chính sách thực tập
- Phần câu hỏi bổ sung
- Phần Góp ý & Kỳ vọng

---

### 🎨 THIẾT KẾ GIAO DIỆN (UI/UX)

#### Màu sắc chính (Color Palette)
Sử dụng **dark sidebar + light content area**:

```css
/* Sidebar (Dark Navy Blue) */
--sidebar-bg: #1c222a;
--sidebar-header-bg: #283e5b;
--sidebar-header-border: #435c7c;
--sidebar-link-color: #cccccc;
--sidebar-link-hover: #e6e6e6;
--sidebar-active-bg: #0a0c0e;
--sidebar-active-text: #ffffff;
--sidebar-search-bg: #202c3c;

/* Content Area (Light) */
--content-bg: #ffffff;
--text-color: #323235;
--heading-color: #778ba5;
--link-color: #4881cd;
--link-hover: #599af1;

/* Accent Colors */
--accent-orange: #f19e39;      /* Navigation arrows */
--accent-blue: #4881cd;        /* Links, anchor tags */
--accent-aws: #fd9827;         /* AWS/brand color in footer */

/* Code Block */
--code-bg: #1c222a;
```

#### Typography
- **Font chính**: `"Amazon Ember"`, fallback: `"Work Sans"`, `"Inter"`, `sans-serif`
- **Font tiêu đề**: `"Amazon Ember"`, fallback: `"Montserrat"`, `sans-serif`
- Import từ Google Fonts: `Inter`, `Montserrat`

#### Left Sidebar (Navigation Menu)
- **Chiều rộng**: 300px (cố định trên desktop)
- **Header của sidebar**:
  - Logo (hình AWS hoặc logo tùy chỉnh)
  - Tên website/báo cáo
  - Dropdown chuyển ngôn ngữ EN ↔ VI (nếu muốn đa ngôn ngữ)
- **Search box**: Ô tìm kiếm với icon kính lúp
- **Menu tree** (cây thư mục có thể mở rộng/thu gọn):
  ```
  📄 Internship Report (Home)
  ▶ 1. Worklog
      ▶ Week 1
      ▶ Week 2
      ...
  ▶ 2. Proposal
  ▶ 3. Blogs Posted
      ▶ Blog 1
      ▶ Blog 2
  ▶ 4. Events Participated
      ▶ Event 1
  ▶ 5. Workshop
      ▶ 5.1 Overview
      ▶ 5.2 Prerequisites
      ...
  ▶ 6. Self-Evaluation
  ▶ 7. Sharing & Feedback
  ```
- Số thứ tự in đậm trước tên mục (ví dụ: **1.** Worklog)
- Icon "đã đọc" (read indicator) khi trang đã được truy cập
- **Footer của sidebar**: Links shortcut (ví dụ: AWS Study Group Blog, Facebook Group)

#### Top Bar (trên content area)
- Nút hamburger (☰) để toggle sidebar trên mobile
- Breadcrumb navigation: `Home > Worklog > Week 1`
- Nút "Edit this page" (icon github, link tới GitHub repo) — tùy chọn

#### Main Content Area
- Padding rộng rãi (40px) tạo cảm giác thoải mái
- `max-width: 900px` cho phần nội dung, canh giữa
- **H1**: Tiêu đề trang (màu tối, nổi bật)
- **H2, H3, H4, H5**: Màu xanh xám (`#778ba5`)
- **Links**: Màu xanh (`#4881cd`), hover `#599af1`
- **Code blocks**: Nền tối, syntax highlighting
- **Images**: Hiển thị toàn chiều rộng, có thể click để phóng to (lightbox)
- **Notice boxes** (hộp thông báo màu sắc):
  - ⚠️ Warning: Nền vàng nhạt, viền cam (`#fd9827`)
  - ℹ️ Info: Nền xanh nhạt, viền xanh
  - ✅ Success/Note: Nền xanh lá nhạt, viền xanh lá
  - ❌ Danger: Nền đỏ nhạt, viền đỏ
- **Tables**: Styled với header nổi bật, zebra-striping, responsive

#### Right Table of Contents (TOC)
- Hiển thị anchor links của các heading (H2, H3) trong trang hiện tại
- Sticky (dính theo khi scroll)
- Highlight heading đang trong vùng nhìn thấy

#### Bottom Navigation
- Nút **Previous** (← ) và **Next** (→) để chuyển trang tuần tự
- Màu cam/orange (`#f19e39`)

---

### ⚙️ CHỨC NĂNG (FEATURES)

#### Bắt buộc
1. **Sidebar Toggle**: Sidebar có thể ẩn/hiện bằng nút hamburger (☰)
2. **Tree Navigation**: Menu sidebar dạng cây, có thể mở rộng/thu gọn từng mục
3. **Active State**: Trang đang xem được highlight trong menu
4. **Visited Pages**: Đánh dấu các trang đã xem (dùng localStorage)
5. **Breadcrumb**: Điều hướng breadcrumb trên top bar
6. **Previous/Next Navigation**: Nút điều hướng ở cuối mỗi trang
7. **Search**: Tìm kiếm nội dung trong sidebar
8. **Responsive Design**: Hoạt động tốt trên mobile, tablet, desktop
9. **Code Syntax Highlighting**: Dùng Highlight.js hoặc Prism.js
10. **Image Lightbox**: Click vào ảnh để phóng to

#### Tùy chọn (nâng cao)
11. **Đa ngôn ngữ**: Toggle EN ↔ VI
12. **Dark/Light Mode**: Toggle sáng/tối
13. **Reading Progress Bar**: Thanh tiến trình đọc ở top
14. **Copy to Clipboard**: Nút copy cho code blocks
15. **Smooth Scroll**: Cuộn mượt đến các anchor

---

### 📁 CẤU TRÚC FILE ĐỀ XUẤT

```
project/
├── index.html                    # Trang chủ (Homepage)
├── css/
│   ├── main.css                  # CSS chính (layout, typography)
│   ├── sidebar.css               # CSS cho sidebar
│   ├── components.css            # Notice boxes, tables, code blocks
│   └── responsive.css            # Media queries
├── js/
│   ├── main.js                   # Logic chính (sidebar, navigation)
│   ├── search.js                 # Chức năng tìm kiếm
│   └── highlight.min.js          # Syntax highlighting
├── pages/
│   ├── 1-worklog/
│   │   ├── index.html            # Worklog overview
│   │   ├── week1.html
│   │   ├── week2.html
│   │   └── ...
│   ├── 2-proposal/
│   │   └── index.html
│   ├── 3-blogs/
│   │   ├── index.html
│   │   ├── blog1.html
│   │   └── blog2.html
│   ├── 4-events/
│   │   ├── index.html
│   │   └── event1.html
│   ├── 5-workshop/
│   │   ├── index.html
│   │   ├── overview.html
│   │   ├── prerequisites.html
│   │   ├── lab-step1.html
│   │   └── cleanup.html
│   ├── 6-self-evaluation/
│   │   └── index.html
│   └── 7-feedback/
│       └── index.html
└── images/
    ├── avatar.png                # Ảnh đại diện sinh viên
    ├── logo.png                  # Logo
    └── ...                       # Ảnh minh họa các chương
```

---

### 🧩 CHI TIẾT CÁC COMPONENT

#### Component: Notice Box
```html
<!-- Warning Box -->
<div class="notice warning">
  <p>⚠️ <strong>Lưu ý:</strong> Nội dung bên dưới chỉ mang tính tham khảo.</p>
</div>

<!-- Info Box -->
<div class="notice info">
  <p>ℹ️ <strong>Thông tin:</strong> Chi tiết quan trọng cần biết.</p>
</div>
```

Styling: Viền màu bên trái (4px), nền màu nhạt tương ứng.

#### Component: Code Block
```html
<pre><code class="language-python">
import boto3
s3 = boto3.client('s3')
response = s3.list_buckets()
</code></pre>
```

Có nút "Copy" ở góc trên phải, nền tối `#1c222a`.

#### Component: Architecture Diagram
```html
<figure class="architecture-diagram">
  <img src="/images/architecture.png" alt="System Architecture" 
       class="lightbox-trigger" />
  <figcaption>Hình 1: Kiến trúc hệ thống tổng quan</figcaption>
</figure>
```

#### Component: Self-Evaluation Table
```html
<table class="evaluation-table">
  <thead>
    <tr>
      <th>STT</th>
      <th>Tiêu chí</th>
      <th>Mô tả</th>
      <th>Tốt</th>
      <th>Khá</th>
      <th>TB</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>Kiến thức chuyên môn</td>
      <td>Hiểu biết ngành, áp dụng kiến thức...</td>
      <td>✅</td>
      <td>☐</td>
      <td>☐</td>
    </tr>
  </tbody>
</table>
```

---

### 📱 RESPONSIVE BREAKPOINTS

| Breakpoint | Hành vi |
|-----------|---------|
| `>= 1200px` | 3 cột đầy đủ: Sidebar + Content + TOC |
| `768px – 1199px` | 2 cột: Sidebar + Content (TOC ẩn) |
| `< 768px` | 1 cột: Content (Sidebar hidden, toggle bằng hamburger) |

---

### 🌟 YÊU CẦU THIẾT KẾ PHONG CÁCH

1. **Premium, chuyên nghiệp**: Cảm giác như một tài liệu kỹ thuật thực sự của AWS
2. **Dark sidebar contrast**: Sidebar tối tạo độ tương phản cao với content area sáng
3. **Subtle animations**:
   - Sidebar slide-in khi toggle (transition 0.3s ease)
   - Menu item hover animation
   - Smooth scroll
   - Fade-in khi tải trang
4. **Typography hierarchy rõ ràng**: Heading lớn → nhỏ dần có sự phân cấp rõ
5. **Consistent spacing**: Padding/margin thống nhất theo hệ 8px
6. **AWS-inspired color scheme**: Màu cam/orange của AWS (`#fd9827`, `#f19e39`) làm accent

---

### 📝 NỘI DUNG MẪU (để test)

Sử dụng nội dung sau để điền vào trang chủ:
- **Họ tên**: Nguyễn Văn A
- **Trường**: Đại học Sư phạm Kỹ thuật TP.HCM
- **Chuyên ngành**: Công nghệ Thông tin
- **Công ty**: Amazon Web Services Vietnam
- **Vị trí**: Workforce Bootcamp - First Cloud AI Journey
- **Thời gian**: 12/08/2025 – 12/11/2025

Workshop mẫu (Chương 5): **"Secure Hybrid Access to S3 using VPC Endpoints"**
- Giới thiệu AWS PrivateLink, Gateway Endpoint và Interface Endpoint
- 6 bước thực hành: Overview → Prerequisites → Access from VPC → Access from On-premises → Endpoint Policies → Clean up

---

### ✅ CHECKLIST HOÀN THÀNH

- [ ] Sidebar với cây menu đầy đủ 7 chương
- [ ] Trang chủ với thông tin sinh viên + ảnh đại diện
- [ ] Chương 1: Worklog với 12 trang tuần
- [ ] Chương 2: Proposal với đầy đủ 8 mục, sơ đồ kiến trúc, bảng chi phí
- [ ] Chương 3: Blogs Posted với 3 bài blog
- [ ] Chương 4: Events Participated với 2 sự kiện
- [ ] Chương 5: Workshop với 6 bước hướng dẫn
- [ ] Chương 6: Self-Evaluation với bảng đánh giá 12 tiêu chí
- [ ] Chương 7: Sharing & Feedback đầy đủ
- [ ] Search functionality
- [ ] Breadcrumb navigation
- [ ] Previous/Next navigation
- [ ] Visited page tracking
- [ ] Responsive design (mobile-friendly)
- [ ] Code syntax highlighting
- [ ] Notice boxes (warning, info, success)
- [ ] Image lightbox
- [ ] Smooth animations & transitions
