import { SiteProfile, TimelineItem } from "../types";
import { withBase } from "../utils/paths";

export const siteProfile: SiteProfile = {
  name: "邢家豪",
  title: {
    zh: "正在寻找 UE5 可视化 / 虚拟仿真 / 数字展陈相关实习",
    en: "Seeking Relevant Internships in UE5 Visualization, Virtual Simulation, and Digital Exhibition"
  },
  subtitle: {
    zh: "工业设计工程研究生，主攻三维场景、数字展示内容与 UE5 实时引擎表达，面向展陈展示、教育仿真和三维可视化方向求职。",
    en: "Graduate student in industrial design engineering focused on 3D scenes, digital exhibition content, and UE5 real-time presentation for exhibition, education simulation, and 3D visualization roles."
  },
  intro: {
    zh: "我具备数字媒体内容创作、基础交互开发与 3D 场景制作能力，当前正在集中投递 UE5 可视化、虚拟仿真、数字展陈与三维交互展示方向的相关实习，希望进入能兼顾内容表达、空间叙事与引擎实践的团队。",
    en: "I build digital media content, basic interaction prototypes, and 3D scenes, and I am actively applying for relevant internships in UE5 visualization, virtual simulation, digital exhibition, and 3D interactive presentation."
  },
  heroTags: [
    {
      zh: "UE5 场景搭建",
      en: "UE5 scene building"
    },
    {
      zh: "数字展陈内容",
      en: "digital exhibition storytelling"
    },
    {
      zh: "3D 资产流程",
      en: "3D asset workflow"
    }
  ],
  heroFacts: [
    {
      label: {
        zh: "求职状态",
        en: "Status"
      },
      value: {
        zh: "实习积极投递中",
        en: "Actively applying for internships"
      }
    },
    {
      label: {
        zh: "目标岗位",
        en: "Target roles"
      },
      value: {
        zh: "UE5 可视化 / 虚拟仿真 / 数字展陈",
        en: "UE5 visualization / virtual simulation / digital exhibition"
      }
    },
    {
      label: {
        zh: "到岗时间",
        en: "Availability"
      },
      value: {
        zh: "一周内到岗",
        en: "Available within one week"
      }
    },
    {
      label: {
        zh: "城市偏好",
        en: "Preferred region"
      },
      value: {
        zh: "长三角一带",
        en: "Yangtze River Delta"
      }
    },
    {
      label: {
        zh: "投递偏向",
        en: "Preferred sectors"
      },
      value: {
        zh: "展馆展示 / 教育仿真 / 三维可视化",
        en: "exhibition / education simulation / 3D visualization"
      }
    },
    {
      label: {
        zh: "当前城市",
        en: "Base"
      },
      value: {
        zh: "上海",
        en: "Shanghai"
      }
    }
  ],
  location: {
    zh: "中国，上海",
    en: "Shanghai, China"
  },
  resumePath: withBase("/xingjiahao-resume.pdf"),
  contacts: [
    {
      label: {
        zh: "邮箱",
        en: "Email"
      },
      value: "17320608805@163.com",
      href: "mailto:17320608805@163.com"
    },
    {
      label: {
        zh: "电话",
        en: "Phone"
      },
      value: "17320608805",
      href: "tel:17320608805"
    },
    {
      label: {
        zh: "微信",
        en: "WeChat"
      },
      value: "xiaozimo2844"
    }
  ],
  about: [
    {
      zh: "本科阶段主修数字媒体技术，系统学习过 Web 开发、三维造型、虚拟现实交互设计与开发、虚拟现实引擎技术、VR 仿真技术与数字影视后期。",
      en: "My undergraduate training in digital media technology covered web development, 3D modeling, VR interaction design, real-time engine workflows, VR simulation, and digital post-production."
    },
    {
      zh: "研究生阶段继续围绕生成式智能设计、人因工程设计与数据处理、艺术与科技研究等方向扩展，保持对虚拟现实、游戏和技术美术相关领域的持续兴趣。",
      en: "In graduate school, I have expanded into generative design, human factors and data processing, and art-and-technology research while maintaining a strong interest in VR, games, and technical art adjacent work."
    }
  ],
  education: [
    {
      period: "2025.09 - Present",
      school: {
        zh: "上海电机学院 设计与艺术学院",
        en: "School of Design and Art, Shanghai Dianji University"
      },
      degree: {
        zh: "工业设计工程专业研究生",
        en: "M.Eng. candidate in Industrial Design Engineering"
      }
    },
    {
      period: "2021.09 - 2025.06",
      school: {
        zh: "保定学院 信息工程学院",
        en: "School of Information Engineering, Baoding University"
      },
      degree: {
        zh: "数字媒体技术专业本科",
        en: "B.S. in Digital Media Technology"
      }
    }
  ],
  skills: [
    {
      title: {
        zh: "实时引擎与交互",
        en: "Real-time engines and interaction"
      },
      items: ["UE5", "Unity3D", "Blueprint basics", "Niagara awareness", "C# basics"]
    },
    {
      title: {
        zh: "3D 资产与场景",
        en: "3D assets and scenes"
      },
      items: ["3ds Max", "ZBrush", "Substance Painter", "Substance Designer", "RizomUV", "Scene lighting"]
    },
    {
      title: {
        zh: "视觉表达与设计",
        en: "Visual communication and design"
      },
      items: ["Photoshop", "Illustrator", "Cinema 4D", "Layout design", "Display content design"]
    }
  ],
  sectionTitles: {
    about: {
      zh: "关于我",
      en: "About"
    },
    skills: {
      zh: "技能与方向",
      en: "Skills"
    },
    projects: {
      zh: "精选项目",
      en: "Featured Projects"
    },
    experience: {
      zh: "经历与荣誉",
      en: "Experience & Honors"
    },
    contact: {
      zh: "联系我",
      en: "Contact"
    }
  }
};

export const experienceItems: TimelineItem[] = [
  {
    period: "2023.09 - 2024.06",
    title: {
      zh: "古生物数字博物馆项目",
      en: "Digital Paleontology Museum Project"
    },
    body: {
      zh: "负责论文框架准备、摄像机场景动画制作、古海洋生物数字博物馆场景搭建，项目成功入选国家级大学生创新训练计划平台。",
      en: "Prepared the research structure, created camera animation sequences, and built digital exhibition scenes for the paleontology museum project, which was selected for the national undergraduate innovation program."
    }
  },
  {
    period: "2021.09 - 2022.06",
    title: {
      zh: "挑战杯省级二等奖项目负责人",
      en: "Lead of a provincial Challenge Cup award project"
    },
    body: {
      zh: "担任“大荒千秋”系列文创产品项目负责人，统筹时间节点、组织组会、安排成员任务并参与视觉和产品设计工作。",
      en: "Led the Da Huang Qian Qiu cultural product project, coordinating milestones, team meetings, task allocation, and contributing to visual and product design."
    }
  },
  {
    period: "2025.11 - 2026.01",
    title: {
      zh: "课程与训练营补充经历",
      en: "Additional learning and bootcamp exposure"
    },
    body: {
      zh: "参加腾讯“开局一课”并结课，也接触过 OpenLight 技术美术方向训练营内容，持续补充实时引擎与技术美术相关认知。",
      en: "Completed Tencent's entry course and explored technical-art-focused training content through OpenLight, continuing to deepen my understanding of real-time engines and technical art."
    }
  }
];

export const honorItems: TimelineItem[] = [
  {
    period: "Award",
    title: {
      zh: "第十三届“挑战杯”中国大学生创业计划竞赛省级二等奖",
      en: "Provincial Second Prize, 13th Challenge Cup Chinese College Student Entrepreneurship Competition"
    },
    body: {
      zh: "具备项目协作、时间统筹与方案表达能力。",
      en: "Evidence of project coordination, time management, and proposal communication."
    }
  },
  {
    period: "Certificate",
    title: {
      zh: "CET4 英语四级证书",
      en: "CET-4 English Certificate"
    },
    body: {
      zh: "能够支持基础英文阅读与双语求职表达。",
      en: "Supports basic English reading and bilingual job-facing communication."
    }
  }
];
