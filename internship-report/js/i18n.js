/* ============================================
   I18N.JS - Bilingual Support (VI / EN)
   ============================================ */

window.I18N = {
  vi: {
    // Sidebar
    'site.title': 'Báo Cáo Thực Tập',
    'site.subtitle': 'Đặng Quang Phong · AWS Intern',
    'search.placeholder': 'Tìm kiếm...',
    'search.noResult': 'Không tìm thấy kết quả',
    // Topbar
    'nav.edit': 'Chỉnh sửa trang này',
    // Bottom nav
    'nav.prev': 'Trang trước',
    'nav.next': 'Trang tiếp theo',
    // TOC
    'toc.title': 'Mục lục trang',
    // Home
    'home.title': 'Báo Cáo Thực Tập',
    'home.subtitle': 'Công ty TNHH Amazon Web Services Viet Nam',
    'home.welcome': 'Chào mừng đến với báo cáo thực tập của tôi!',
    'home.welcome.desc': 'Trang web này ghi lại toàn bộ hành trình thực tập 3 tháng tại Amazon Web Services Vietnam, bao gồm nhật ký công việc, đề xuất dự án, blog kỹ thuật, sự kiện đã tham gia, workshop và đánh giá cá nhân.',
    'home.chapters': 'Các Chương Báo Cáo',
    'home.studentInfo': 'Thông Tin Sinh Viên',
    // Student info
    'student.name': 'Họ và Tên',
    'student.phone': 'Số Điện Thoại',
    'student.email': 'Email',
    'student.university': 'Trường Đại Học',
    'student.major': 'Chuyên Ngành',
    'student.class': 'Lớp',
    'student.company': 'Công Ty Thực Tập',
    'student.position': 'Vị Trí',
    'student.duration': 'Thời Gian',
    // Footer links
    'footer.blog': 'AWS Study Group Blog',
    'footer.group': 'Facebook Group',
    'footer.github': 'GitHub Repository',
    // Chapter titles
    'ch1.title': 'Worklog – Nhật Ký Công Việc',
    'ch1.desc': '12 tuần nhật ký công việc chi tiết trong quá trình thực tập',
    'ch2.title': 'Proposal – Đề Xuất Dự Án',
    'ch2.desc': 'Kiến trúc và kế hoạch triển khai dự án VPC Endpoints',
    'ch3.title': 'Blogs Posted – Bài Viết',
    'ch3.desc': 'Các bài viết kỹ thuật đã đăng lên cộng đồng AWS',
    'ch4.title': 'Events Participated – Sự Kiện',
    'ch4.desc': 'Các sự kiện đã tham gia trong quá trình thực tập',
    'ch5.title': 'Workshop – Thực Hành',
    'ch5.desc': 'Workshop kỹ thuật: Secure Hybrid Access to S3 using VPC Endpoints',
    'ch6.title': 'Self-Evaluation – Tự Đánh Giá',
    'ch6.desc': 'Đánh giá kết quả và kinh nghiệm thu được sau thực tập',
    'ch7.title': 'Sharing & Feedback – Chia Sẻ',
    'ch7.desc': 'Cảm nhận và phản hồi về chương trình thực tập',
    // Evaluation
    'eval.criteria': 'Tiêu Chí',
    'eval.desc': 'Mô Tả',
    'eval.good': 'Tốt',
    'eval.fair': 'Khá',
    'eval.avg': 'Trung Bình',
  },
  en: {
    'site.title': 'Internship Report',
    'site.subtitle': 'Dang Quang Phong · AWS Intern',
    'search.placeholder': 'Search...',
    'search.noResult': 'No results found',
    'nav.edit': 'Edit this page',
    'nav.prev': 'Previous',
    'nav.next': 'Next',
    'toc.title': 'On this page',
    'home.title': 'Internship Report',
    'home.subtitle': 'Amazon Web Services Vietnam LLC',
    'home.welcome': 'Welcome to my internship report!',
    'home.welcome.desc': 'This website documents my complete 3-month internship journey at Amazon Web Services Vietnam, including weekly worklog, project proposal, technical blogs, events, workshop, and personal evaluation.',
    'home.chapters': 'Report Chapters',
    'home.studentInfo': 'Student Information',
    'student.name': 'Full Name',
    'student.phone': 'Phone Number',
    'student.email': 'Email',
    'student.university': 'University',
    'student.major': 'Major',
    'student.class': 'Class',
    'student.company': 'Company',
    'student.position': 'Position',
    'student.duration': 'Duration',
    'footer.blog': 'AWS Study Group Blog',
    'footer.group': 'Facebook Group',
    'footer.github': 'GitHub Repository',
    'ch1.title': 'Worklog',
    'ch1.desc': '12 weeks of detailed weekly work logs during the internship',
    'ch2.title': 'Proposal',
    'ch2.desc': 'Architecture and implementation plan for VPC Endpoints project',
    'ch3.title': 'Blogs Posted',
    'ch3.desc': 'Technical blog posts published to the AWS community',
    'ch4.title': 'Events Participated',
    'ch4.desc': 'Events attended during the internship period',
    'ch5.title': 'Workshop',
    'ch5.desc': 'Technical workshop: Secure Hybrid Access to S3 using VPC Endpoints',
    'ch6.title': 'Self-Evaluation',
    'ch6.desc': 'Evaluation of results and skills gained from the internship',
    'ch7.title': 'Sharing & Feedback',
    'ch7.desc': 'Reflections and feedback on the internship program',
    'eval.criteria': 'Criteria',
    'eval.desc': 'Description',
    'eval.good': 'Good',
    'eval.fair': 'Fair',
    'eval.avg': 'Average',
  }
};

window.getCurrentLang = function() {
  return localStorage.getItem('lang') || 'vi';
};

window.setLang = function(lang) {
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang === 'vi' ? 'vi' : 'en';
  window.applyTranslations();
  window.renderSidebar();
  // Update lang toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
};

window.t = function(key) {
  const lang = window.getCurrentLang();
  return (window.I18N[lang] && window.I18N[lang][key]) || window.I18N['vi'][key] || key;
};

window.applyTranslations = function() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = window.t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = window.t(key);
  });
};
