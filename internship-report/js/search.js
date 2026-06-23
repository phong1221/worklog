/* ============================================
   SEARCH.JS - Client-side Full Text Search
   ============================================ */

(function() {
  'use strict';

  // Search index - all pages with searchable content
  const SEARCH_INDEX = [
    { id: 'home', path: 'index.html', titleVI: 'Trang Chủ', titleEN: 'Homepage', tags: 'sinh viên thực tập student internship aws' },
    { id: 'worklog', path: 'pages/1-worklog/index.html', titleVI: 'Worklog – Tổng quan', titleEN: 'Worklog – Overview', tags: 'nhật ký tuần week worklog' },
    { id: 'week1', path: 'pages/1-worklog/week1.html', titleVI: 'Tuần 1 – Onboarding', titleEN: 'Week 1 – Onboarding', tags: 'tuần 1 onboarding làm quen môi trường week' },
    { id: 'week2', path: 'pages/1-worklog/week2.html', titleVI: 'Tuần 2 – IAM & S3', titleEN: 'Week 2 – IAM & S3', tags: 'iam s3 bucket policy security week tuần 2' },
    { id: 'week3', path: 'pages/1-worklog/week3.html', titleVI: 'Tuần 3 – VPC & Networking', titleEN: 'Week 3 – VPC & Networking', tags: 'vpc networking ec2 subnet week tuần 3' },
    { id: 'week4', path: 'pages/1-worklog/week4.html', titleVI: 'Tuần 4 – RDS & Database', titleEN: 'Week 4 – RDS & Database', tags: 'rds database mysql postgresql week tuần 4' },
    { id: 'week5', path: 'pages/1-worklog/week5.html', titleVI: 'Tuần 5 – Lambda', titleEN: 'Week 5 – Lambda', tags: 'lambda serverless function week tuần 5' },
    { id: 'week6', path: 'pages/1-worklog/week6.html', titleVI: 'Tuần 6 – CloudFormation', titleEN: 'Week 6 – CloudFormation', tags: 'cloudformation iac infrastructure week tuần 6' },
    { id: 'week7', path: 'pages/1-worklog/week7.html', titleVI: 'Tuần 7 – Workshop Prep', titleEN: 'Week 7 – Workshop Prep', tags: 'workshop vpc endpoints privatelink week tuần 7' },
    { id: 'week8', path: 'pages/1-worklog/week8.html', titleVI: 'Tuần 8 – Workshop Execution', titleEN: 'Week 8 – Workshop Execution', tags: 'workshop lab gateway interface endpoint week tuần 8' },
    { id: 'week9', path: 'pages/1-worklog/week9.html', titleVI: 'Tuần 9 – Blog Writing', titleEN: 'Week 9 – Blog Writing', tags: 'blog viết bài aws community week tuần 9' },
    { id: 'week10', path: 'pages/1-worklog/week10.html', titleVI: 'Tuần 10 – Events', titleEN: 'Week 10 – Events', tags: 'sự kiện events meetup aws week tuần 10' },
    { id: 'week11', path: 'pages/1-worklog/week11.html', titleVI: 'Tuần 11 – Project Work', titleEN: 'Week 11 – Project Work', tags: 'dự án project aws week tuần 11' },
    { id: 'week12', path: 'pages/1-worklog/week12.html', titleVI: 'Tuần 12 – Final Review', titleEN: 'Week 12 – Final Review', tags: 'hoàn thành kết thúc presentation week tuần 12' },
    { id: 'proposal', path: 'pages/2-proposal/index.html', titleVI: 'Proposal – Đề xuất dự án', titleEN: 'Proposal', tags: 'đề xuất proposal vpc endpoints s3 architecture aws' },
    { id: 'blogs', path: 'pages/3-blogs/index.html', titleVI: 'Blogs Posted', titleEN: 'Blogs Posted', tags: 'blog bài viết aws community' },
    { id: 'blog1', path: 'pages/3-blogs/blog1.html', titleVI: 'Blog 1: VPC Endpoints', titleEN: 'Blog 1: VPC Endpoints', tags: 'vpc endpoints gateway interface blog aws' },
    { id: 'blog2', path: 'pages/3-blogs/blog2.html', titleVI: 'Blog 2: IAM Best Practices', titleEN: 'Blog 2: IAM Best Practices', tags: 'iam best practices security blog aws' },
    { id: 'blog3', path: 'pages/3-blogs/blog3.html', titleVI: 'Blog 3: Serverless Lambda', titleEN: 'Blog 3: Serverless Lambda', tags: 'lambda serverless function blog aws' },
    { id: 'events', path: 'pages/4-events/index.html', titleVI: 'Events Participated', titleEN: 'Events Participated', tags: 'sự kiện events meetup' },
    { id: 'event1', path: 'pages/4-events/event1.html', titleVI: 'AWS Study Group Meetup', titleEN: 'AWS Study Group Meetup', tags: 'meetup study group aws community' },
    { id: 'event2', path: 'pages/4-events/event2.html', titleVI: 'First Cloud AI Journey Demo Day', titleEN: 'Demo Day', tags: 'demo day cloud ai journey presentation' },
    { id: 'workshop', path: 'pages/5-workshop/index.html', titleVI: 'Workshop – S3 VPC Endpoints', titleEN: 'Workshop – S3 VPC Endpoints', tags: 'workshop lab hướng dẫn s3 vpc' },
    { id: 'ws-overview', path: 'pages/5-workshop/overview.html', titleVI: '5.1 Workshop Overview', titleEN: '5.1 Workshop Overview', tags: 'tổng quan overview workshop vpc s3' },
    { id: 'ws-prerequisites', path: 'pages/5-workshop/prerequisites.html', titleVI: '5.2 Prerequisites', titleEN: '5.2 Prerequisites', tags: 'yêu cầu prerequisites setup aws' },
    { id: 'ws-lab1', path: 'pages/5-workshop/lab-step1.html', titleVI: '5.3 Lab – Bước 1', titleEN: '5.3 Lab – Step 1', tags: 'lab step 1 vpc setup tạo' },
    { id: 'ws-lab2', path: 'pages/5-workshop/lab-step2.html', titleVI: '5.4 Lab – Bước 2', titleEN: '5.4 Lab – Step 2', tags: 'lab step 2 gateway endpoint s3' },
    { id: 'ws-lab3', path: 'pages/5-workshop/lab-step3.html', titleVI: '5.5 Lab – Bước 3', titleEN: '5.5 Lab – Step 3', tags: 'lab step 3 interface endpoint privatelink' },
    { id: 'ws-lab4', path: 'pages/5-workshop/lab-step4.html', titleVI: '5.6 Lab – Bước 4', titleEN: '5.6 Lab – Step 4', tags: 'lab step 4 on-premises hybrid access' },
    { id: 'ws-cleanup', path: 'pages/5-workshop/cleanup.html', titleVI: '5.7 Dọn dẹp', titleEN: '5.7 Clean Up', tags: 'cleanup xóa tài nguyên resources' },
    { id: 'evaluation', path: 'pages/6-self-evaluation/index.html', titleVI: 'Self-Evaluation – Tự đánh giá', titleEN: 'Self-Evaluation', tags: 'tự đánh giá self evaluation kỹ năng' },
    { id: 'feedback', path: 'pages/7-feedback/index.html', titleVI: 'Sharing & Feedback – Chia sẻ', titleEN: 'Sharing & Feedback', tags: 'chia sẻ phản hồi feedback cảm nhận thực tập' }
  ];

  function initSearch() {
    const input = document.getElementById('sidebar-search');
    const results = document.getElementById('search-results');
    if (!input || !results) return;

    const ROOT = document.body.dataset.root || './';
    const lang = window.getCurrentLang ? window.getCurrentLang() : 'vi';

    input.addEventListener('input', function() {
      const query = this.value.trim().toLowerCase();
      if (!query) { results.classList.remove('visible'); return; }

      const matches = SEARCH_INDEX.filter(item => {
        const title = lang === 'en' ? item.titleEN : item.titleVI;
        return title.toLowerCase().includes(query) || item.tags.toLowerCase().includes(query);
      }).slice(0, 8);

      if (matches.length === 0) {
        results.innerHTML = `<div class="search-result-item"><div class="search-result-title">${window.t ? window.t('search.noResult') : 'Không tìm thấy'}</div></div>`;
      } else {
        results.innerHTML = matches.map(item => {
          const title = lang === 'en' ? item.titleEN : item.titleVI;
          return `<div class="search-result-item" onclick="location.href='${ROOT + item.path}'">
            <div class="search-result-title">${highlight(title, query)}</div>
            <div class="search-result-path">${item.path}</div>
          </div>`;
        }).join('');
      }
      results.classList.add('visible');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !results.contains(e.target)) {
        results.classList.remove('visible');
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { results.classList.remove('visible'); input.blur(); }
    });
  }

  function highlight(text, query) {
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark style="background:#fd9827;color:#000;border-radius:2px;padding:0 2px">$1</mark>');
  }

  document.addEventListener('DOMContentLoaded', initSearch);
})();
