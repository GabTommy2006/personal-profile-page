// Thay nội dung mẫu bên dưới bằng thông tin thật của bạn.
module.exports = {
  name: 'Hoàng Phúc Hưng',
  nickname: 'Gabriel Tommy',
  monogram: 'GT',
  avatar: '/images/avatar.jpg',
  role: 'Full-stack Web Developer · Sinh viên năm 3, VN-UK',
  headline: 'Xây dựng những sản phẩm mình thích và mang lại giá trị cho mọi người.',
  intro: 'Mình là sinh viên năm 3 ngành Khoa học và Kỹ thuật máy tính tại Viện Nghiên cứu và Đào tạo Việt - Anh (VN-UK), Đại học Đà Nẵng. Mình đang không ngừng học hỏi kiến thức và rèn luyện kỹ năng lập trình Full-stack để có thể tự tay tạo ra những sản phẩm mình yêu thích lẫn những công cụ hữu ích cho mọi người.',
  skillGroups: [
    {
      label: 'Ngôn ngữ',
      items: [
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'Python', icon: 'python' }
      ]
    },
    {
      label: 'Frontend',
      items: [
        { name: 'Next.js', icon: 'nextdotjs' },
        { name: 'HTML', icon: 'html5' },
        { name: 'CSS', icon: 'css' }
      ]
    },
    {
      label: 'Backend & Database',
      items: [
        { name: 'Node.js', icon: 'nodedotjs' },
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'Supabase', icon: 'supabase' }
      ]
    },
    {
      label: 'Công cụ',
      items: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' }
      ]
    },
    {
      label: 'AI Coding Agents',
      items: [
        { name: 'GitHub Copilot', icon: 'githubcopilot' },
        { name: 'Antigravity', svgIcon: 'antigravity' },
        { name: 'Codex', svgIcon: 'codex' }
      ]
    }
  ],
  projects: [
    {
      name: 'Hôm Nay Ăn Gì?',
      course: 'Advanced Web Design',
      badge: 'Nhóm 3 người',
      featured: true,
      icon: 'web',
      url: 'https://github.com/TonyLikeDev/hom_nay_an_gi',
      description: 'Ứng dụng web giải quyết nỗi phân vân chọn món mỗi ngày với trải nghiệm gợi ý nhanh và kết nối quán ăn thực tế.',
      highlights: [
        'Quay chọn món ngẫu nhiên và hiển thị các quán có bán món đó',
        'Hỗ trợ tra cứu công thức nấu ăn, đặt món hoặc tìm đường đến quán'
      ],
      note: 'Lưu ý: Database trên Supabase đã hết hạn ngủ đông (free tier) nên dữ liệu cũ không còn khả dụng.',
      tags: ['Web App', 'Supabase', 'Gợi ý món ăn']
    },
    {
      name: 'Wind-to-do',
      course: 'Web Design Development',
      badge: 'Nhóm 4 người',
      featured: true,
      icon: 'kanban',
      url: 'https://github.com/TonyLikeDev/WindTodo-V1',
      description: 'Ứng dụng web quản lý công việc lấy cảm hứng từ Trello, giúp tổ chức và theo dõi tiến độ đầu việc trực quan.',
      highlights: [
        'Sắp xếp công việc theo bảng và cột theo phong cách Kanban',
        'Phối hợp thiết kế và phát triển web trong nhóm 4 thành viên'
      ],
      tags: ['Web App', 'Quản lý công việc', 'Kanban']
    },
    {
      name: 'Dự đoán chỉ số Expected Goal (xG)',
      course: 'Introduction to AI',
      badge: 'Cá nhân',
      icon: 'ai',
      url: 'https://github.com/GabTommy2006/AI-Final-Project-xG',
      description: 'Dự án AI đầu tay bằng Python tính toán xác suất ghi bàn kỳ vọng (xG) từ dữ liệu các tình huống dứt điểm trong bóng đá.',
      highlights: [
        'Xây dựng mô hình Logistic Regression kết hợp các công thức bóng đá',
        'Sử dụng bộ dữ liệu mã nguồn mở hợp pháp từ StatsBomb trên GitHub'
      ],
      tags: ['Python', 'Logistic Regression', 'StatsBomb']
    },
    {
      name: 'SanXanh',
      course: 'System Engineering Project',
      badge: 'Bản demo',
      icon: 'calendar',
      url: 'https://github.com/GabTommy2006/dat-san-tu-dau-ph',
      description: 'Bản demo báo cáo cho ứng dụng đặt sân cầu lông và quản lý lịch sân, tối ưu trải nghiệm cho người chơi lẫn chủ sân.',
      highlights: [
        'Xây dựng luồng đặt sân cầu lông trực tuyến cho người chơi',
        'Hỗ trợ theo dõi và quản lý lịch sân trong bản demo báo cáo'
      ],
      tags: ['Đặt sân cầu lông', 'Quản lý sân', 'Demo']
    },
    {
      name: 'Minigolf 2D Game',
      course: 'Basic Project',
      badge: 'Cá nhân',
      icon: 'game',
      url: 'https://github.com/GabTommy2006/Basic-Project---2026-27---Minigolf',
      description: 'Tựa game Minigolf 2D chạy trên Godot Engine — cột mốc đầu tiên mình tự tay thử sức với lập trình game.',
      highlights: [
        'Tự tìm hiểu Godot Engine và xử lý cơ chế chơi game 2D cơ bản',
        'Hoàn thiện dự án cá nhân từ ý tưởng đến bản chơi thử cuối kỳ'
      ],
      tags: ['Godot Engine', '2D Game', 'Cá nhân']
    },
    {
      name: 'Team Medici — App nhắc uống thuốc',
      course: 'Design Thinking',
      badge: 'Giải 3',
      highlight: true,
      icon: 'award',
      url: 'https://www.figma.com/proto/mPpgn0Dv1qel1pJE2vcKr4/Design-Thinking?node-id=331-185&starting-point-node-id=592%3A649&t=co2I3RSEaMXFbqHf-1',
      linkType: 'figma',
      linkLabel: 'Figma ↗',
      description: 'Prototype ứng dụng hỗ trợ nhắc lịch uống thuốc đúng giờ, tập trung vào bài toán chăm sóc sức khỏe hằng ngày.',
      highlights: [
        'Thiết kế prototype trực quan dựa trên quy trình Design Thinking',
        'Ý tưởng được đánh giá cao và đạt Giải 3 cuối kỳ của môn học'
      ],
      tags: ['Prototype', 'Design Thinking', 'Giải 3']
    }
  ],
  contactNote: 'Nếu bạn muốn trao đổi về dự án, cơ hội thực tập hoặc góp ý, hãy liên hệ với mình qua email hoặc GitHub nhé.',
  email: 'hungmc.060606@gmail.com',
  github: {
    label: 'GitHub · @GabTommy2006',
    url: 'https://github.com/GabTommy2006'
  },
  en: {
    title: 'Hoàng Phúc Hưng (Gabriel Tommy) · Full-stack Web Developer',
    nav: { skills: 'Skills', projects: 'Projects', contact: 'Contact' },
    role: 'Full-stack Web Developer · 3rd-year Student, VN-UK',
    headline: 'Building products I love and creating useful experiences for everyone.',
    intro: 'I am a 3rd-year Computer Science & Engineering student at the VN-UK Institute for Research and Executive Education, The University of Danang. I am constantly learning and practicing Full-stack development to turn ideas into complete web products for myself and the community.',
    ctaProjects: 'View projects',
    ctaContact: 'Contact me',
    skillsHeading: 'Skills',
    skillGroupLabels: ['Languages', 'Frontend', 'Backend & Database', 'Tools', 'AI Coding Agents'],
    projectsHeading: 'Projects',
    projectsCount: '06 projects',
    projectsSub: 'Selected university course projects and prototypes I have built at VN-UK.',
    projects: [
      {
        name: 'Hôm Nay Ăn Gì?',
        badge: 'Team of 3',
        description: 'A web app solving the daily "what to eat" dilemma with quick meal suggestions and real restaurant discovery.',
        highlights: [
          'Random dish picker that surfaces nearby places serving the chosen meal',
          'Supports looking up recipes, ordering food, or getting directions'
        ],
        note: 'Note: The free-tier Supabase database has expired after hibernation, so the original dataset is no longer available.',
        tags: ['Web App', 'Supabase', 'Food Discovery']
      },
      {
        name: 'Wind-to-do',
        badge: 'Team of 4',
        description: 'A Trello-inspired task management web app for organizing workflows and tracking progress visually.',
        highlights: [
          'Kanban-style boards and columns to structure daily tasks',
          'Designed and built collaboratively in a 4-member team'
        ],
        tags: ['Web App', 'Task Management', 'Kanban']
      },
      {
        name: 'Expected Goal (xG) Predictor',
        badge: 'Solo',
        description: 'My first Python AI project estimating football shot scoring probability (xG) from match event data.',
        highlights: [
          'Trained a Logistic Regression model combined with football analytics formulas',
          'Powered by open-source StatsBomb event data on GitHub'
        ],
        tags: ['Python', 'Logistic Regression', 'StatsBomb']
      },
      {
        name: 'SanXanh',
        badge: 'Demo',
        description: 'A presentation demo for a badminton court booking and schedule management application.',
        highlights: [
          'Streamlined court booking flow tailored for players',
          'Court scheduling and management features showcased in the final demo'
        ],
        tags: ['Badminton Booking', 'Court Management', 'Demo']
      },
      {
        name: 'Minigolf 2D Game',
        badge: 'Solo',
        description: 'A 2D Minigolf game built with Godot Engine — my very first hands-on step into game development.',
        highlights: [
          'Learned Godot Engine fundamentals and 2D game mechanics from scratch',
          'Completed an individual playable prototype for the final term'
        ],
        tags: ['Godot Engine', '2D Game', 'Solo']
      },
      {
        name: 'Team Medici — Medication Reminder App',
        badge: '3rd Place',
        description: 'An interactive mobile prototype designed to help users take medication on time every day.',
        highlights: [
          'User-centered interactive prototype crafted through Design Thinking',
          'Awarded 3rd Place in the final Design Thinking course showcase'
        ],
        tags: ['Prototype', 'Design Thinking', '3rd Place']
      }
    ],
    contactHeading: 'Contact',
    contactNote: 'If you would like to discuss a project, an internship opportunity, or share feedback, feel free to reach out via email or GitHub.',
    backToTop: 'Back to top'
  }
};
