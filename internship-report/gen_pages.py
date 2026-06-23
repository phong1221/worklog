import os

BASE = r'd:\Workshop\internship-report'

def sidebar(root):
    return f'''<aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <a href="{root}index.html" class="sidebar-logo">
        <img src="{root}images/logo.png" alt="Logo" onerror="this.style.display='none'">
        <div class="sidebar-logo-text">
          <div class="sidebar-logo-title" data-i18n="site.title">Bao Cao Thuc Tap</div>
          <div class="sidebar-logo-subtitle" data-i18n="site.subtitle">Dang Quang Phong</div>
        </div>
      </a>
      <div class="sidebar-search">
        <span class="search-icon">&#128269;</span>
        <input type="text" id="sidebar-search" placeholder="Tim kiem...">
        <div class="search-results" id="search-results"></div>
      </div>
    </div>
    <nav class="sidebar-nav"><div id="sidebar-nav"></div></nav>
    <div class="sidebar-footer"><a href="https://cloudjourney.awsstudygroup.com" target="_blank">&#127760; AWS Study Group Blog</a></div>
  </aside>'''

def scripts(root):
    return f'''<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
<script src="{root}js/nav-data.js"></script>
<script src="{root}js/i18n.js"></script>
<script src="{root}js/main.js"></script>
<script src="{root}js/toc.js"></script>
<script src="{root}js/search.js"></script>'''

def page(root, page_id, title, content):
    return f'''<!DOCTYPE html>
<html lang="vi"><head>
  <meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>{title} | AWS Internship</title>
  <link rel="stylesheet" href="{root}css/main.css">
  <link rel="stylesheet" href="{root}css/sidebar.css">
  <link rel="stylesheet" href="{root}css/components.css">
  <link rel="stylesheet" href="{root}css/responsive.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
</head>
<body data-root="{root}" data-page="{page_id}">
<div id="reading-progress"></div>
<div class="page-wrapper">
  {sidebar(root)}
  <div class="sidebar-overlay" id="sidebar-overlay"></div>
  <div class="main-area" id="main-area">
    <header class="topbar">
      <button class="hamburger-btn" id="hamburger-btn">&#9776;</button>
      <nav class="breadcrumb" id="breadcrumb"></nav>
      <div class="topbar-right"><div class="lang-toggle">
        <button class="lang-btn active" data-lang="vi">VI</button>
        <button class="lang-btn" data-lang="en">EN</button>
      </div></div>
    </header>
    <div class="content-toc-wrapper">
      <main class="content-area">{content}</main>
      <aside class="right-toc"><div class="toc-sticky">
        <div class="toc-title">Muc luc trang</div>
        <ul class="toc-list" id="toc-list"></ul>
      </div></aside>
    </div>
    <div class="bottom-nav" id="bottom-nav"></div>
  </div>
</div>
<div id="lightbox-overlay"><button id="lightbox-close">&#10005;</button><img src="" alt=""></div>
{scripts(root)}
</body></html>'''

pages = [
  ('pages/3-blogs/index.html', '../../', 'blogs', 'Blogs Posted',
   '''<div class="page-badge">&#9997;&#65039; Chuong 3</div>
<h1>Blogs Posted &#8211; Bai Viet Da Dang</h1>
<p>Cac bai blog ky thuat da viet va dang len cong dong AWS Study Group trong qua trinh thuc tap.</p>
<div class="blog-list">
  <a href="blog1.html" class="blog-card">
    <div class="blog-card-meta">&#128197; Thang 10/2025 &bull; AWS Networking</div>
    <div class="blog-card-title">VPC Endpoints &#8211; Bao Mat Truy Cap S3 Khong Qua Internet</div>
    <div class="blog-card-excerpt">Huong dan chi tiet cach su dung VPC Gateway Endpoint va Interface Endpoint de truy cap Amazon S3 mot cach bao mat, khong can di qua public Internet.</div>
    <div class="blog-card-arrow">Doc bai &#8594;</div>
  </a>
  <a href="blog2.html" class="blog-card">
    <div class="blog-card-meta">&#128197; Thang 10/2025 &bull; AWS Security</div>
    <div class="blog-card-title">IAM Best Practices &#8211; Least Privilege Trong Thuc Te</div>
    <div class="blog-card-excerpt">Nhung nguyen tac quan trong nhat khi quan ly quyen truy cap tren AWS: tu viec tao IAM policies dung chuan den viec su dung IAM Roles hieu qua.</div>
    <div class="blog-card-arrow">Doc bai &#8594;</div>
  </a>
  <a href="blog3.html" class="blog-card">
    <div class="blog-card-meta">&#128197; Thang 10/2025 &bull; Serverless</div>
    <div class="blog-card-title">Getting Started with AWS Lambda &#8211; Serverless cho Nguoi Moi</div>
    <div class="blog-card-excerpt">Gioi thieu kien truc serverless va cach xay dung Lambda function dau tien, tu viet code den deploy va monitor.</div>
    <div class="blog-card-arrow">Doc bai &#8594;</div>
  </a>
</div>'''),

  ('pages/3-blogs/blog1.html', '../../', 'blog1', 'Blog 1: VPC Endpoints',
   '''<div class="page-badge">&#9997;&#65039; Blog 1</div>
<h1>VPC Endpoints &#8211; Bao Mat Truy Cap S3 Khong Qua Internet</h1>
<p style="color:#888;font-size:.9rem">&#128197; 15/10/2025 &bull; Dang Quang Phong</p>
<div class="notice info"><p>&#8505;&#65039; Bai viet nay duoc dang len <strong>AWS Study Group Vietnam Blog</strong> va nhan duoc phan hoi tich cuc tu cong dong.</p></div>
<h2 id="gioi-thieu">Gioi Thieu</h2>
<p>Khi lam viec voi AWS, mot cau hoi thuong gap la: "Lam sao de EC2 truy cap S3 ma khong qua Internet?" VPC Endpoints chinh la cau tra loi.</p>
<h2 id="loai-endpoint">Hai Loai VPC Endpoint</h2>
<ul>
  <li><strong>Gateway Endpoint:</strong> Ho tro S3 va DynamoDB, mien phi, them route vao Route Table.</li>
  <li><strong>Interface Endpoint (PrivateLink):</strong> Ho tro 100+ AWS services, co phi, tao ENI trong subnet.</li>
</ul>
<h2 id="tao-endpoint">Tao Gateway Endpoint</h2>
<pre><code class="language-bash">aws ec2 create-vpc-endpoint \
  --vpc-id vpc-0123456789abcdef0 \
  --service-name com.amazonaws.ap-southeast-1.s3 \
  --vpc-endpoint-type Gateway \
  --route-table-ids rtb-0123456789abcdef0</code></pre>
<h2 id="endpoint-policy">Endpoint Policy</h2>
<pre><code class="language-json">{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::my-secure-bucket/*"
  }]
}</code></pre>
<h2 id="ket-luan">Ket Luan</h2>
<p>VPC Gateway Endpoint la giai phap mien phi, don gian de bao mat truy cap S3. Nen ap dung mac dinh trong moi VPC production.</p>'''),

  ('pages/3-blogs/blog2.html', '../../', 'blog2', 'Blog 2: IAM Best Practices',
   '''<div class="page-badge">&#9997;&#65039; Blog 2</div>
<h1>IAM Best Practices &#8211; Least Privilege Trong Thuc Te</h1>
<p style="color:#888;font-size:.9rem">&#128197; 18/10/2025 &bull; Dang Quang Phong</p>
<h2 id="least-privilege">Nguyen Tac Least Privilege</h2>
<p>Chi cap quyen toi thieu can thiet. Day la nguyen tac bao mat co ban va quan trong nhat tren AWS.</p>
<h2 id="best-practices">Best Practices</h2>
<ul>
  <li>&#128274; Khong dung root account cho daily tasks</li>
  <li>&#128274; Bat MFA cho tat ca users</li>
  <li>&#128274; Dung IAM Roles thay vi IAM Users cho applications</li>
  <li>&#128274; Review va rotate access keys dinh ky</li>
  <li>&#128274; Su dung IAM Access Analyzer</li>
</ul>
<h2 id="vi-du">Vi Du Policy</h2>
<pre><code class="language-json">{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::my-app-bucket/*",
    "Condition": {
      "StringEquals": {"aws:RequestedRegion": "ap-southeast-1"}
    }
  }]
}</code></pre>
<div class="notice success"><p>&#9989; Policy tren chi cho phep GetObject va PutObject vao dung bucket, gioi han theo region.</p></div>'''),

  ('pages/3-blogs/blog3.html', '../../', 'blog3', 'Blog 3: AWS Lambda',
   '''<div class="page-badge">&#9997;&#65039; Blog 3</div>
<h1>Getting Started with AWS Lambda &#8211; Serverless cho Nguoi Moi</h1>
<p style="color:#888;font-size:.9rem">&#128197; 22/10/2025 &bull; Dang Quang Phong</p>
<h2 id="serverless">Serverless La Gi?</h2>
<p>Serverless khong co nghia la khong co server. No co nghia la ban <strong>khong can quan ly server</strong>. AWS Lambda cho phep chay code ma khong can provision hay scale infrastructure.</p>
<h2 id="hello-lambda">Lambda Function Dau Tien</h2>
<pre><code class="language-python">import json

def lambda_handler(event, context):
    name = event.get('name', 'World')
    return {
        'statusCode': 200,
        'body': json.dumps({'message': f'Hello, {name}!'})
    }</code></pre>
<h2 id="uu-diem">Uu Diem</h2>
<ul>
  <li>&#128200; Auto-scaling theo demand</li>
  <li>&#128181; Pay-per-use: Chi tra tien khi code chay</li>
  <li>&#128295; Khong can quan ly server</li>
  <li>&#9193; Deploy nhanh trong vai giay</li>
</ul>
<h2 id="use-cases">Use Cases Pho Bien</h2>
<ul>
  <li>REST API backend voi API Gateway</li>
  <li>S3 event processing (resize anh, xu ly file)</li>
  <li>Scheduled tasks thay cho cron jobs</li>
  <li>Real-time data processing voi Kinesis</li>
</ul>'''),

  ('pages/4-events/index.html', '../../', 'events', 'Events Participated',
   '''<div class="page-badge">&#127919; Chuong 4</div>
<h1>Events Participated &#8211; Su Kien Da Tham Gia</h1>
<p>Cac su kien da tham gia trong qua trinh thuc tap tai Amazon Web Services Vietnam (8/2025 - 11/2025).</p>
<div class="event-card">
  <div class="event-badge">Meetup</div>
  <div class="event-title">AWS Study Group Monthly Meetup &#8211; October 2025</div>
  <div class="event-meta">
    <span>&#128197; 18/10/2025</span>
    <span>&#128205; TP. Ho Chi Minh (Hybrid)</span>
    <span>&#127891; Speaker + Attendee</span>
  </div>
  <p>Su kien meetup hang thang cua cong dong AWS Study Group Vietnam. Trinh bay lightning talk ve VPC Endpoints.</p>
  <a href="event1.html" class="blog-card-arrow" style="display:inline-block;margin-top:.5rem">Xem chi tiet &#8594;</a>
</div>
<div class="event-card">
  <div class="event-badge">Demo Day</div>
  <div class="event-title">First Cloud AI Journey &#8211; Demo Day 2025</div>
  <div class="event-meta">
    <span>&#128197; 25/10/2025</span>
    <span>&#128205; Ha Noi + Online</span>
    <span>&#127891; Presenter</span>
  </div>
  <p>Su kien tong ket chuong trinh First Cloud AI Journey, trinh bay ket qua du an truoc panel AWS experts.</p>
  <a href="event2.html" class="blog-card-arrow" style="display:inline-block;margin-top:.5rem">Xem chi tiet &#8594;</a>
</div>'''),

  ('pages/4-events/event1.html', '../../', 'event1', 'AWS Study Group Meetup',
   '''<div class="page-badge">&#127919; Su Kien 1</div>
<h1>AWS Study Group Monthly Meetup &#8211; October 2025</h1>
<h2 id="thong-tin">Thong Tin Su Kien</h2>
<div class="info-grid">
  <div class="info-card"><div class="info-card-icon">&#128197;</div><div class="info-card-label">Ngay</div><div class="info-card-value">18/10/2025</div></div>
  <div class="info-card"><div class="info-card-icon">&#128205;</div><div class="info-card-label">Dia Diem</div><div class="info-card-value">TP. Ho Chi Minh (Hybrid)</div></div>
  <div class="info-card"><div class="info-card-icon">&#127891;</div><div class="info-card-label">Vai Tro</div><div class="info-card-value">Lightning Talk Speaker</div></div>
  <div class="info-card"><div class="info-card-icon">&#128101;</div><div class="info-card-label">So Nguoi</div><div class="info-card-value">~120 nguoi</div></div>
</div>
<h2 id="chuong-trinh">Chuong Trinh</h2>
<ul>
  <li>Opening: Tong quan hoat dong cong dong trong thang</li>
  <li>Talk 1: "Serverless Architecture tren AWS"</li>
  <li>Talk 2: "AWS Cost Optimization Best Practices"</li>
  <li><strong>Lightning Talk: "VPC Endpoints" (Dang Quang Phong - 10 phut)</strong></li>
  <li>Networking session va Q&amp;A</li>
</ul>
<h2 id="ket-qua">Ket Qua</h2>
<div class="notice success"><p>&#9989; Lightning talk duoc danh gia tot. Mo rong ket noi voi 15+ AWS professionals. Nhan invite tham gia nhom AWS Study Group core team.</p></div>'''),

  ('pages/4-events/event2.html', '../../', 'event2', 'First Cloud AI Journey Demo Day',
   '''<div class="page-badge">&#127919; Su Kien 2</div>
<h1>First Cloud AI Journey &#8211; Demo Day 2025</h1>
<h2 id="thong-tin">Thong Tin Su Kien</h2>
<div class="info-grid">
  <div class="info-card"><div class="info-card-icon">&#128197;</div><div class="info-card-label">Ngay</div><div class="info-card-value">25/10/2025</div></div>
  <div class="info-card"><div class="info-card-icon">&#128205;</div><div class="info-card-label">Dia Diem</div><div class="info-card-value">Ha Noi + Livestream</div></div>
  <div class="info-card"><div class="info-card-icon">&#127891;</div><div class="info-card-label">Vai Tro</div><div class="info-card-value">Intern Presenter</div></div>
  <div class="info-card"><div class="info-card-icon">&#9203;</div><div class="info-card-label">Thoi Gian Trinh Bay</div><div class="info-card-value">15 phut + 5 phut Q&amp;A</div></div>
</div>
<h2 id="du-an">Du An Trinh Bay</h2>
<p><strong>Secure Hybrid Access to Amazon S3 using VPC Endpoints</strong></p>
<ul>
  <li>Demo truc tiep tren AWS Console va CLI</li>
  <li>Giai thich kien truc va cac quyet dinh thiet ke</li>
  <li>CloudFormation template de deploy toan bo solution</li>
</ul>
<h2 id="ket-qua">Ket Qua</h2>
<div class="notice success"><p>&#9989; Diem danh gia tu panel: <strong>4.5/5</strong>. Nhan loi khen tu AWS Solution Architect ve chat luong CloudFormation template va kha nang trinh bay.</p></div>'''),
]

for path, root, pid, title, content in pages:
    full = os.path.join(BASE, path.replace('/', os.sep))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(page(root, pid, title, content))
    print(f'OK: {path}')
print('Done batch 1')
