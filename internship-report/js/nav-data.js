/* ============================================
   NAV-DATA.JS - Site Structure & Navigation
   Full tree with VI/EN titles for all pages
   ============================================ */

window.SITE_NAV = [
  {
    id: 'home',
    path: 'index.html',
    titleVI: 'Báo Cáo Thực Tập',
    titleEN: 'Internship Report',
    icon: '🏠',
    rootFile: true
  },
  {
    id: 'worklog',
    path: 'pages/1-worklog/index.html',
    titleVI: '1. Worklog',
    titleEN: '1. Worklog',
    icon: '📅',
    children: [
      { id: 'week1',  path: 'pages/1-worklog/week1.html',  titleVI: 'Tuần 1',  titleEN: 'Week 1' },
      { id: 'week2',  path: 'pages/1-worklog/week2.html',  titleVI: 'Tuần 2',  titleEN: 'Week 2' },
      { id: 'week3',  path: 'pages/1-worklog/week3.html',  titleVI: 'Tuần 3',  titleEN: 'Week 3' },
      { id: 'week4',  path: 'pages/1-worklog/week4.html',  titleVI: 'Tuần 4',  titleEN: 'Week 4' },
      { id: 'week5',  path: 'pages/1-worklog/week5.html',  titleVI: 'Tuần 5',  titleEN: 'Week 5' },
      { id: 'week6',  path: 'pages/1-worklog/week6.html',  titleVI: 'Tuần 6',  titleEN: 'Week 6' },
      { id: 'week7',  path: 'pages/1-worklog/week7.html',  titleVI: 'Tuần 7',  titleEN: 'Week 7' },
      { id: 'week8',  path: 'pages/1-worklog/week8.html',  titleVI: 'Tuần 8',  titleEN: 'Week 8' }
    ]
  },
  {
    id: 'proposal',
    path: 'pages/2-proposal/index.html',
    titleVI: '2. Proposal',
    titleEN: '2. Proposal',
    icon: '📋'
  },
  {
    id: 'blogs',
    path: 'pages/3-blogs/index.html',
    titleVI: '3. Blogs Posted',
    titleEN: '3. Blogs Posted',
    icon: '✍️',
    children: [
      { id: 'blog1', path: 'pages/3-blogs/blog1.html', titleVI: 'Blog 1: VPC Endpoints', titleEN: 'Blog 1: VPC Endpoints' },
      { id: 'blog2', path: 'pages/3-blogs/blog2.html', titleVI: 'Blog 2: IAM Best Practices', titleEN: 'Blog 2: IAM Best Practices' },
      { id: 'blog3', path: 'pages/3-blogs/blog3.html', titleVI: 'Blog 3: Serverless với Lambda', titleEN: 'Blog 3: Serverless with Lambda' }
    ]
  },
  {
    id: 'events',
    path: 'pages/4-events/index.html',
    titleVI: '4. Events Participated',
    titleEN: '4. Events Participated',
    icon: '🎯',
    children: [
      { id: 'event1', path: 'pages/4-events/event1.html', titleVI: 'AWS Study Group Meetup', titleEN: 'AWS Study Group Meetup' },
      { id: 'event2', path: 'pages/4-events/event2.html', titleVI: 'First Cloud AI Journey Demo Day', titleEN: 'First Cloud AI Journey Demo Day' }
    ]
  },
  {
    id: 'workshop',
    path: 'pages/5-workshop/index.html',
    titleVI: '5. Workshop',
    titleEN: '5. Workshop',
    icon: '🛠️',
    children: [
      { id: 'ws-overview',      path: 'pages/5-workshop/overview.html',       titleVI: '5.1 Tổng quan',         titleEN: '5.1 Overview' },
      { id: 'ws-prerequisites', path: 'pages/5-workshop/prerequisites.html',   titleVI: '5.2 Yêu cầu',           titleEN: '5.2 Prerequisites' },
      { id: 'ws-lab1',          path: 'pages/5-workshop/lab-step1.html',       titleVI: '5.3 Lab – Bước 1',      titleEN: '5.3 Lab – Step 1' },
      { id: 'ws-lab2',          path: 'pages/5-workshop/lab-step2.html',       titleVI: '5.4 Lab – Bước 2',      titleEN: '5.4 Lab – Step 2' },
      { id: 'ws-lab3',          path: 'pages/5-workshop/lab-step3.html',       titleVI: '5.5 Lab – Bước 3',      titleEN: '5.5 Lab – Step 3' },
      { id: 'ws-lab4',          path: 'pages/5-workshop/lab-step4.html',       titleVI: '5.6 Lab – Bước 4',      titleEN: '5.6 Lab – Step 4' },
      { id: 'ws-cleanup',       path: 'pages/5-workshop/cleanup.html',         titleVI: '5.7 Dọn dẹp',           titleEN: '5.7 Clean Up' }
    ]
  },
  {
    id: 'evaluation',
    path: 'pages/6-self-evaluation/index.html',
    titleVI: '6. Self-Evaluation',
    titleEN: '6. Self-Evaluation',
    icon: '📊'
  },
  {
    id: 'feedback',
    path: 'pages/7-feedback/index.html',
    titleVI: '7. Sharing & Feedback',
    titleEN: '7. Sharing & Feedback',
    icon: '💬'
  }
];

// Flatten to ordered list for prev/next navigation
window.FLAT_PAGES = [];
(function flatten(nodes) {
  nodes.forEach(node => {
    window.FLAT_PAGES.push(node);
    if (node.children) flatten(node.children);
  });
})(window.SITE_NAV);
