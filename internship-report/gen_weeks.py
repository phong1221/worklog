import os

ROOT = r'd:\Workshop\internship-report\pages\1-worklog'

weeks_data = [
    (1, "12/08/2025", "Onboarding", ["Tham du orientation va lam quen voi team mentor", "Thiet lap tai khoan AWS IAM cho thuc tap sinh", "Cai dat AWS CLI va cau hinh", "Doc tai lieu AWS Well-Architected Framework", "Lam quen quy trinh: Daily standup, Jira, Confluence"], "AWS IAM, CLI, Cloud concepts"),
    (2, "18/08/2025", "IAM &amp; Amazon S3", ["Nghien cuu AWS IAM: Users, Groups, Roles, Policies", "Thuc hanh voi Amazon S3: bucket, object, lifecycle", "Cau hinh S3 Bucket Policies va ACLs", "Tim hieu S3 storage classes: Standard, IA, Glacier", "Lab: tao IAM role cho EC2 truy cap S3"], "IAM Policy logic, S3 security, Least privilege"),
    (3, "25/08/2025", "VPC &amp; Networking", ["Thiet ke VPC voi CIDR planning", "Cau hinh Public/Private Subnet", "Thiet lap Internet Gateway, NAT Gateway", "Cau hinh Route Tables, Security Groups, Network ACLs", "Thuc hanh VPC Peering"], "VPC architecture, Subnet design, Network security"),
    (4, "01/09/2025", "RDS &amp; Database", ["Trien khai Amazon RDS MySQL va PostgreSQL", "Cau hinh Multi-AZ deployment", "Thiet lap Read Replicas", "Thuc hanh backup va restore", "So sanh RDS vs Aurora vs DynamoDB"], "RDS architecture, HA patterns, Database migration"),
    (5, "08/09/2025", "Lambda &amp; Serverless", ["Xay dung Lambda functions voi Python va Node.js", "Tich hop Lambda voi API Gateway", "Su dung Lambda Layers quan ly dependencies", "Trien khai event-driven voi S3, DynamoDB triggers", "Monitoring voi CloudWatch va X-Ray"], "Serverless patterns, Cold start, Event-driven"),
    (6, "15/09/2025", "CloudFormation &amp; IaC", ["Hoc cu phap CloudFormation (YAML/JSON)", "Tao stack: VPC, EC2, RDS toan bo", "Su dung Nested Stacks va StackSets", "Thuc hanh Parameters, Mappings, Conditions, Outputs", "So sanh CloudFormation voi Terraform va CDK"], "IaC best practices, Stack lifecycle, Dependencies"),
    (7, "22/09/2025", "Workshop Preparation", ["Nghien cuu AWS PrivateLink va VPC Endpoints", "Len ke hoach noi dung workshop 6 buoc", "Viet tai lieu huong dan chi tiet tung buoc", "Chuan bi CloudFormation template cho workshop", "Test va validate toan bo luong workshop"], "VPC Endpoint types, PrivateLink architecture, Endpoint policies"),
    (8, "29/09/2025", "Workshop Execution", ["Trinh bay workshop cho nhom thuc tap va mentor", "Huong dan tung buoc: VPC, Gateway Endpoint, Interface Endpoint", "Demo truy cap S3 qua Endpoint khong qua Internet", "Huong dan cau hinh Endpoint Policies", "Huong dan cleanup tai nguyen sau workshop"], "Workshop facilitation, Public speaking, Technical docs"),
    (9, "06/10/2025", "Blog Writing", ["Viet blog 1: VPC Endpoints - Bao Mat Truy Cap S3", "Viet blog 2: IAM Best Practices - Least Privilege", "Viet blog 3: Serverless voi AWS Lambda", "Dang cac bai blog len AWS Study Group platform", "Tuong tac cong dong: tra loi comments, review bai"], "Technical writing, Knowledge sharing, Community building"),
    (10, "13/10/2025", "Events &amp; Networking", ["Tham gia AWS Study Group Monthly Meetup thang 10", "Trinh bay lightning talk ve VPC Endpoints", "Tham du First Cloud AI Journey Demo Day", "Demo du an truoc panel AWS experts", "Networking voi cac intern va AWS practitioners"], "Presentation skills, Networking, Community engagement"),
    (11, "20/10/2025", "Project Consolidation", ["Hoan thien CloudFormation template cho workshop", "Viet README va documentation tren GitHub", "Code review voi mentor, refactor templates", "Cap nhat workshop guide theo feedback", "Chuan bi noi dung bao cao thuc tap"], "Documentation, Code review culture, GitHub workflow"),
    (12, "27/10/2025", "Final Review &amp; Presentation", ["Tong ket toan bo 12 tuan hoc tap va lam viec", "Chuan bi slide trinh bay ket qua thuc tap (20 phut)", "Demo du an VPC Endpoints Workshop", "Nhan feedback tu mentor va team admin", "Hoan thanh bao cao thuc tap cuoi ky"], "Presentation, Project retrospective, Career development"),
]

template = '''<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tuan {n} - {title} | AWS Internship</title>
  <link rel="stylesheet" href="../../css/main.css">
  <link rel="stylesheet" href="../../css/sidebar.css">
  <link rel="stylesheet" href="../../css/components.css">
  <link rel="stylesheet" href="../../css/responsive.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
</head>
<body data-root="../../" data-page="week{n}">
<div id="reading-progress"></div>
<div class="page-wrapper">
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <a href="../../index.html" class="sidebar-logo">
        <img src="../../images/logo.png" alt="Logo" onerror="this.style.display=\'none\'">
        <div class="sidebar-logo-text">
          <div class="sidebar-logo-title" data-i18n="site.title">Bao Cao Thuc Tap</div>
          <div class="sidebar-logo-subtitle" data-i18n="site.subtitle">Dang Quang Phong &middot; AWS Intern</div>
        </div>
      </a>
      <div class="sidebar-search">
        <span class="search-icon">&#128269;</span>
        <input type="text" id="sidebar-search" placeholder="Tim kiem...">
        <div class="search-results" id="search-results"></div>
      </div>
    </div>
    <nav class="sidebar-nav"><div id="sidebar-nav"></div></nav>
    <div class="sidebar-footer">
      <a href="https://cloudjourney.awsstudygroup.com" target="_blank">&#127760; AWS Study Group Blog</a>
    </div>
  </aside>
  <div class="sidebar-overlay" id="sidebar-overlay"></div>
  <div class="main-area" id="main-area">
    <header class="topbar">
      <button class="hamburger-btn" id="hamburger-btn">&#9776;</button>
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
        <div class="page-badge">&#128197; Worklog &middot; Tuan {n} / 12</div>
        <h1>Tuan {n} &ndash; {title}</h1>
        <p style="color:#888;font-size:0.9rem;margin-bottom:1.5rem">&#128197; Ngay bat dau: <strong>{date}</strong></p>

        <h2 id="cong-viec">Cong Viec Trong Tuan</h2>
        <ul>
{task_items}
        </ul>

        <h2 id="ket-qua">Ket Qua &amp; Kien Thuc Thu Duoc</h2>
        <div class="notice success">
          <p>&#9989; <strong>Ket qua:</strong> Hoan thanh cac nhiem vu duoc giao, hieu ro hon ve {learn}.</p>
        </div>

        <h2 id="ghi-chu">Ghi Chu &amp; Quan Sat</h2>
        <div class="notice warning">
          <p>&#9888;&#65039; <strong>Luu y:</strong> Luon kiem tra chi phi phat sinh khi thuc hanh tren AWS. Don dep tai nguyen sau moi buoi lab.</p>
        </div>
        <p>Tuan nay la mot trong nhung tuan hoc hoi nhieu nhat. Viec hands-on truc tiep giup toi hieu sau hon so voi chi doc tai lieu. Toi nhan ra tam quan trong cua viec len ke hoach architecture truoc khi trien khai.</p>

      </main>
      <aside class="right-toc">
        <div class="toc-sticky">
          <div class="toc-title">Muc luc trang</div>
          <ul class="toc-list" id="toc-list"></ul>
        </div>
      </aside>
    </div>
    <div class="bottom-nav" id="bottom-nav"></div>
  </div>
</div>
<div id="lightbox-overlay"><button id="lightbox-close">&#10005;</button><img src="" alt=""></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
<script src="../../js/nav-data.js"></script>
<script src="../../js/i18n.js"></script>
<script src="../../js/main.js"></script>
<script src="../../js/toc.js"></script>
<script src="../../js/search.js"></script>
</body>
</html>'''

for n, date, title, tasks, learn in weeks_data:
    task_items = '\n'.join(f'          <li>{t}</li>' for t in tasks)
    content = template.format(n=n, date=date, title=title, task_items=task_items, learn=learn)
    path = os.path.join(ROOT, f'week{n}.html')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'Created: week{n}.html')

print('All week pages created!')
