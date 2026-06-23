
# Script to generate all week pages
$weeks = @(
  @{n=1; date="12/08/2025"; title="Onboarding & Làm Quen Môi Trường"; titleEN="Onboarding & Environment Setup"; tasks=@(
    "Tham dự buổi orientation và làm quen với đội ngũ mentor, team admin",
    "Thiết lập tài khoản AWS IAM với quyền hạn phù hợp cho thực tập sinh",
    "Cài đặt và cấu hình AWS CLI, AWS Management Console",
    "Đọc tài liệu AWS Well-Architected Framework và Cloud Practitioner Essentials",
    "Làm quen với quy trình làm việc: Daily standup, Jira, Confluence"
  ); learn="AWS IAM basics, AWS CLI setup, Cloud concepts fundamentals"; tools="AWS Console, AWS CLI, VS Code"},
  @{n=2; date="18/08/2025"; title="IAM & Amazon S3"; titleEN="IAM & Amazon S3"; tasks=@(
    "Nghiên cứu sâu về AWS Identity and Access Management (IAM)",
    "Tạo và quản lý Users, Groups, Roles và Policies",
    "Thực hành với Amazon S3: tạo bucket, quản lý object, lifecycle policies",
    "Cấu hình S3 Bucket Policies và ACLs",
    "Tìm hiểu về S3 storage classes: Standard, IA, Glacier"
  ); learn="IAM Policy evaluation logic, S3 security model, Least privilege principle"; tools="AWS IAM, Amazon S3, AWS Policy Simulator"},
  @{n=3; date="25/08/2025"; title="VPC & Networking"; titleEN="VPC & Networking"; tasks=@(
    "Thiết kế và triển khai Virtual Private Cloud (VPC) với CIDR planning",
    "Cấu hình Public Subnet và Private Subnet",
    "Thiết lập Internet Gateway, NAT Gateway cho outbound traffic",
    "Cấu hình Route Tables, Security Groups và Network ACLs",
    "Thực hành với VPC Peering và Transit Gateway"
  ); learn="VPC architecture, Subnet design, Network security layers"; tools="Amazon VPC, EC2, AWS Network Manager"},
  @{n=4; date="01/09/2025"; title="RDS & Database Services"; titleEN="RDS & Database Services"; tasks=@(
    "Triển khai Amazon RDS MySQL và PostgreSQL",
    "Cấu hình Multi-AZ deployment cho high availability",
    "Thiết lập Read Replicas để tăng hiệu suất đọc",
    "Thực hành backup và restore với automated backups",
    "So sánh RDS vs Aurora vs DynamoDB cho các use cases khác nhau"
  ); learn="RDS architecture, High Availability patterns, Database migration"; tools="Amazon RDS, MySQL Workbench, AWS DMS"},
  @{n=5; date="08/09/2025"; title="Lambda & Serverless Architecture"; titleEN="Lambda & Serverless"; tasks=@(
    "Xây dựng AWS Lambda functions với Python và Node.js",
    "Tích hợp Lambda với API Gateway để tạo REST API",
    "Sử dụng Lambda Layers để quản lý dependencies",
    "Triển khai event-driven architecture với S3, DynamoDB triggers",
    "Monitoring với CloudWatch Logs và X-Ray tracing"
  ); learn="Serverless design patterns, Cold start optimization, Event-driven architecture"; tools="AWS Lambda, API Gateway, CloudWatch, X-Ray"},
  @{n=6; date="15/09/2025"; title="CloudFormation & Infrastructure as Code"; titleEN="CloudFormation & IaC"; tasks=@(
    "Học cú pháp CloudFormation template (YAML/JSON)",
    "Tạo stack triển khai toàn bộ infrastructure: VPC, EC2, RDS",
    "Sử dụng CloudFormation Nested Stacks và StackSets",
    "Thực hành với Parameters, Mappings, Conditions và Outputs",
    "So sánh CloudFormation với Terraform và CDK"
  ); learn="IaC best practices, Stack lifecycle management, Resource dependencies"; tools="AWS CloudFormation, AWS CDK, cfn-lint"},
  @{n=7; date="22/09/2025"; title="Workshop Preparation – VPC Endpoints"; titleEN="Workshop Preparation"; tasks=@(
    "Nghiên cứu AWS PrivateLink và VPC Endpoints (Gateway & Interface)",
    "Lên kế hoạch nội dung workshop: 6 bước thực hành",
    "Viết tài liệu hướng dẫn chi tiết từng bước",
    "Chuẩn bị CloudFormation template cho workshop infrastructure",
    "Test và validate toàn bộ luồng workshop từ đầu đến cuối"
  ); learn="VPC Endpoint types, PrivateLink architecture, Endpoint policies"; tools="Amazon VPC, AWS PrivateLink, CloudFormation"},
  @{n=8; date="29/09/2025"; title="Workshop Execution – Secure Hybrid Access to S3"; titleEN="Workshop Execution"; tasks=@(
    "Trình bày workshop cho nhóm thực tập và mentor",
    "Hướng dẫn từng bước: tạo VPC, Gateway Endpoint, Interface Endpoint",
    "Demo truy cập S3 từ trong VPC qua Endpoint (không qua Internet)",
    "Hướng dẫn cấu hình Endpoint Policies để kiểm soát quyền truy cập",
    "Hướng dẫn cleanup tài nguyên để tránh phát sinh chi phí"
  ); learn="Workshop facilitation, Public speaking, Technical documentation"; tools="Amazon S3, VPC Endpoints, AWS CLI, AWS Console"},
  @{n=9; date="06/10/2025"; title="Blog Writing & Community Contribution"; titleEN="Blog Writing"; tasks=@(
    "Viết bài blog 1: 'VPC Endpoints – Bảo Mật Truy Cập S3 Không Qua Internet'",
    "Viết bài blog 2: 'IAM Best Practices – Least Privilege trong thực tế'",
    "Viết bài blog 3: 'Serverless với AWS Lambda – Getting Started'",
    "Đăng các bài blog lên AWS Study Group platform",
    "Tương tác với cộng đồng: trả lời comments, review bài của người khác"
  ); learn="Technical writing, Knowledge sharing, Community building"; tools="AWS Study Group Blog, Markdown, GitHub"},
  @{n=10; date="13/10/2025"; title="Events & Community Networking"; titleEN="Events & Networking"; tasks=@(
    "Tham gia AWS Study Group Monthly Meetup – October 2025",
    "Trình bày lightning talk về VPC Endpoints tại meetup",
    "Tham dự First Cloud AI Journey Demo Day",
    "Demo dự án thực tập trước panel gồm các AWS experts",
    "Networking với các intern khác và AWS practitioners"
  ); learn="Public presentation, Networking skills, Community engagement"; tools="Zoom, Slide deck, Demo environment"},
  @{n=11; date="20/10/2025"; title="Project Consolidation & Documentation"; titleEN="Project Consolidation"; tasks=@(
    "Hoàn thiện CloudFormation template cho toàn bộ workshop infrastructure",
    "Viết README và documentation chi tiết trên GitHub",
    "Code review với mentor: refactor và tối ưu CloudFormation templates",
    "Cập nhật workshop guide dựa trên feedback từ participants",
    "Chuẩn bị nội dung báo cáo thực tập"
  ); learn="Documentation best practices, Code review culture, GitHub workflow"; tools="GitHub, VS Code, CloudFormation, AWS CLI"},
  @{n=12; date="27/10/2025"; title="Final Review & Presentation"; titleEN="Final Review"; tasks=@(
    "Tổng kết toàn bộ 12 tuần học tập và làm việc",
    "Chuẩn bị slide trình bày kết quả thực tập (20 phút)",
    "Demo dự án VPC Endpoints Workshop trước ban lãnh đạo",
    "Nhận feedback từ mentor và team admin",
    "Hoàn thành báo cáo thực tập cuối kỳ"
  ); learn="Presentation skills, Project retrospective, Career development"; tools="PowerPoint, AWS Console, Zoom"}
)

foreach ($w in $weeks) {
  $n = $w.n
  $date = $w.date
  $title = $w.title
  $titleEN = $w.titleEN
  $tasks = $w.tasks -join "`n"
  $learn = $w.learn
  $tools = $w.tools

  # Build task list HTML
  $taskHtml = ($w.tasks | ForEach-Object { "          <li>$_</li>" }) -join "`n"

  # Prev/Next
  $prevLink = if ($n -eq 1) { "index.html" } else { "week$($n-1).html" }
  $prevTitle = if ($n -eq 1) { "Worklog Overview" } else { "Tuần $($n-1)" }
  $nextLink = if ($n -eq 12) { "../../pages/2-proposal/index.html" } else { "week$($n+1).html" }
  $nextTitle = if ($n -eq 12) { "Proposal" } else { "Tuần $($n+1)" }

  $content = @"
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tuần $n – $title | AWS Internship</title>
  <meta name="description" content="Nhật ký công việc Tuần $n thực tập tại Amazon Web Services Vietnam.">
  <link rel="stylesheet" href="../../css/main.css">
  <link rel="stylesheet" href="../../css/sidebar.css">
  <link rel="stylesheet" href="../../css/components.css">
  <link rel="stylesheet" href="../../css/responsive.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
</head>
<body data-root="../../" data-page="week$n">
<div id="reading-progress"></div>
<div class="page-wrapper">
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <a href="../../index.html" class="sidebar-logo">
        <img src="../../images/logo.png" alt="Logo" onerror="this.style.display='none'">
        <div class="sidebar-logo-text">
          <div class="sidebar-logo-title" data-i18n="site.title">Báo Cáo Thực Tập</div>
          <div class="sidebar-logo-subtitle" data-i18n="site.subtitle">Đặng Quang Phong · AWS Intern</div>
        </div>
      </a>
      <div class="sidebar-search">
        <span class="search-icon">🔍</span>
        <input type="text" id="sidebar-search" placeholder="Tìm kiếm...">
        <div class="search-results" id="search-results"></div>
      </div>
    </div>
    <nav class="sidebar-nav"><div id="sidebar-nav"></div></nav>
    <div class="sidebar-footer">
      <a href="https://cloudjourney.awsstudygroup.com" target="_blank">🌐 AWS Study Group Blog</a>
      <a href="https://www.facebook.com/groups/AWSStudyGroup" target="_blank">👥 Facebook Group</a>
    </div>
  </aside>
  <div class="sidebar-overlay" id="sidebar-overlay"></div>
  <div class="main-area" id="main-area">
    <header class="topbar">
      <button class="hamburger-btn" id="hamburger-btn">☰</button>
      <nav class="breadcrumb" id="breadcrumb"></nav>
      <div class="topbar-right">
        <div class="lang-toggle">
          <button class="lang-btn active" data-lang="vi">VI</button>
          <button class="lang-btn" data-lang="en">EN</button>
        </div>
      </div>
    </header>
    <div class="content-toc-wrapper">
      <main class="content-area">
        <div class="page-badge">📅 Worklog · Tuần $n / 12</div>
        <h1>Tuần $n – $title</h1>
        <p style="color:#888;font-size:0.9rem;margin-bottom:1.5rem">🗓️ Ngày bắt đầu: <strong>$date</strong></p>

        <h2 id="cong-viec">Công Việc Trong Tuần</h2>
        <ul>
$taskHtml
        </ul>

        <h2 id="ket-qua">Kết Quả & Kiến Thức Thu Được</h2>
        <div class="notice success">
          <p>✅ <strong>Kết quả:</strong> Hoàn thành các nhiệm vụ được giao, hiểu rõ hơn về $learn.</p>
        </div>

        <h2 id="cong-cu">Công Cụ & Dịch Vụ Sử Dụng</h2>
        <p>$tools</p>

        <h2 id="ghi-chu">Ghi Chú & Quan Sát</h2>
        <div class="notice warning">
          <p>⚠️ <strong>Lưu ý:</strong> Luôn kiểm tra chi phí phát sinh khi thực hành trên AWS. Dọn dẹp tài nguyên sau mỗi buổi lab.</p>
        </div>
        <p>Tuần này là một trong những tuần học hỏi nhiều nhất. Việc hands-on trực tiếp trên AWS Console giúp tôi hiểu sâu hơn so với chỉ đọc tài liệu. Tôi nhận ra tầm quan trọng của việc lên kế hoạch architecture trước khi triển khai để tránh sai sót và phát sinh chi phí không cần thiết.</p>

      </main>
      <aside class="right-toc">
        <div class="toc-sticky">
          <div class="toc-title">Mục lục trang</div>
          <ul class="toc-list" id="toc-list"></ul>
        </div>
      </aside>
    </div>
    <div class="bottom-nav" id="bottom-nav"></div>
  </div>
</div>
<div id="lightbox-overlay"><button id="lightbox-close">✕</button><img src="" alt=""></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
<script src="../../js/nav-data.js"></script>
<script src="../../js/i18n.js"></script>
<script src="../../js/main.js"></script>
<script src="../../js/toc.js"></script>
<script src="../../js/search.js"></script>
</body>
</html>
"@

  $path = "d:\Workshop\internship-report\pages\1-worklog\week$n.html"
  [System.IO.File]::WriteAllText($path, $content, [System.Text.Encoding]::UTF8)
  Write-Host "Created: week$n.html"
}
Write-Host "All week pages created!"
