import { Project } from "../types";
import { withBase } from "../utils/paths";

const asset = (path: string) => withBase(path);

const museumGallery = [
  asset("/projects/museum/step-1.png"),
  asset("/projects/museum/step-2.jpg"),
  asset("/projects/museum/step-3.jpg"),
  asset("/projects/museum/step-4.jpg")
];

const ueSceneGallery = [
  asset("/projects/ue-scene/ui-start.png"),
  asset("/projects/ue-scene/scene-before-lighting.png"),
  asset("/projects/ue-scene/scene-after-lighting.png"),
  asset("/projects/ue-scene/niagara-portal.png"),
  asset("/projects/ue-scene/enemy-ai-blackboard.png")
];

const assetGallery = [
  asset("/projects/assets/weapon-pbr.png"),
  asset("/projects/assets/stylized-character.png")
];

const supportGallery = [
  asset("/projects/interaction/ncda-1.jpg"),
  asset("/projects/interaction/ncda-2.jpg"),
  asset("/projects/interaction/ncda-3.jpg"),
  asset("/projects/interaction/menu-design.jpg")
];

export const projects: Project[] = [
  {
    slug: "digital-paleontology-museum",
    title: {
      zh: "古生物数字博物馆",
      en: "Digital Paleontology Museum"
    },
    summary: {
      zh: "围绕古海洋生物展示内容搭建数字展馆，负责场景搭建、镜头动画与展示内容落位，强调展馆叙事与空间可读性。",
      en: "A digital exhibition space for ancient marine life, focused on scene building, camera animation, and exhibit placement with clear spatial storytelling."
    },
    role: {
      zh: "负责论文前期框架准备、摄像机场景动画制作、场馆环境搭建与部分 UI、展示内容制作。",
      en: "Handled early research framing, camera animation, environment construction, and part of the exhibition UI and display content."
    },
    tools: ["UE5", "3ds Max", "Photoshop", "Scene layout", "Display UI"],
    highlights: [
      {
        zh: "将数字展馆表达和古生物主题内容结合，强调空间信息层次与观展动线。",
        en: "Combined digital exhibition storytelling with paleontology content, focusing on hierarchy and visitor flow."
      },
      {
        zh: "参与场景搭建、镜头组织和展示内容排布，形成较完整的展馆表达闭环。",
        en: "Worked across scene construction, camera sequencing, and exhibit arrangement to deliver a cohesive showcase."
      },
      {
        zh: "项目成果入选国家级大学生创新训练计划平台，具备明确的项目背景与研究支撑。",
        en: "The project was selected for a national undergraduate innovation program, providing strong academic and project context."
      }
    ],
    coverImage: asset("/projects/museum/poster.jpg"),
    gallery: museumGallery,
    videoUrl: asset("/projects/museum/demo.mp4"),
    featured: true,
    detailAvailable: true,
    category: {
      zh: "数字展陈 / 场景展示",
      en: "Digital exhibition / spatial presentation"
    },
    year: "2023 - 2024"
  },
  {
    slug: "ue-visualization-scene",
    title: {
      zh: "UE5 场景与毕业设计实践",
      en: "UE5 Visualization Scene and Graduation Project Practice"
    },
    summary: {
      zh: "基于 UE5 的场景类项目实践，涉及打光、材质调整、敌人 AI 逻辑、传送门特效、场景动画与界面内容制作。",
      en: "A UE5-based scene practice covering lighting, material tuning, simple enemy logic, portal effects, scene animation, and interface content."
    },
    role: {
      zh: "负责场景表现和部分交互实现，重点在实时画面质感与基础逻辑衔接。",
      en: "Responsible for visual scene presentation and part of the interactive implementation, with attention to real-time rendering and basic logic integration."
    },
    tools: ["UE5", "Niagara", "Blueprint", "Material tuning", "Lighting"],
    highlights: [
      {
        zh: "具备场景打光、材质整理、特效氛围和 UI 内容结合的综合意识。",
        en: "Demonstrates a combined understanding of lighting, material polish, effects atmosphere, and UI integration."
      },
      {
        zh: "通过基础敌人 AI、传送门特效与场景动画，体现从视觉到交互的过渡能力。",
        en: "Shows the transition from visuals to interaction through simple enemy logic, portal effects, and scene animation."
      },
      {
        zh: "适合作为 UE5 可视化、虚拟仿真和场景展示岗位的核心能力证明。",
        en: "Serves as a core proof point for UE5 visualization, virtual simulation, and spatial presentation roles."
      }
    ],
    coverImage: asset("/projects/ue-scene/scene-after-lighting.png"),
    gallery: ueSceneGallery,
    videoUrl: asset("/projects/ue-scene/demo.mp4"),
    featured: true,
    detailAvailable: true,
    category: {
      zh: "UE5 可视化 / 实时场景",
      en: "UE5 visualization / real-time scenes"
    },
    year: "2024 - 2025"
  },
  {
    slug: "stylized-3d-assets",
    title: {
      zh: "3D 资产制作与角色道具练习",
      en: "3D Asset Workflow and Stylized Prop Practice"
    },
    summary: {
      zh: "围绕枪械道具与卡通角色练习 3D 资产制作流程，包含基础 PBR 武器制作和根据原画还原的风格化角色，展示建模、贴图理解与风格表达能力。",
      en: "A focused 3D asset practice set covering a basic PBR weapon workflow and a stylized character built from concept art, showing modeling, texturing, and style translation ability."
    },
    role: {
      zh: "独立完成模型制作、UV 整理、基础材质与贴图处理，并根据不同对象切换写实向与风格化表达思路，补充 3D 资产制作基础。",
      en: "Independently handled modeling, UV cleanup, and foundational material and texture work, adjusting between more realistic and stylized asset thinking across different pieces."
    },
    tools: ["3ds Max", "RizomUV", "Substance Painter", "ZBrush", "Rendering"],
    highlights: [
      {
        zh: "以枪械道具展示基础 PBR 资产流程，说明我具备从建模到材质贴图落地的完整实践能力。",
        en: "Uses the weapon piece to demonstrate a basic PBR asset workflow from modeling through material and texture execution."
      },
      {
        zh: "以卡通角色展示根据原画进行三维还原的能力，说明我不仅能做流程，也能处理风格转译。",
        en: "Uses the stylized character to show the ability to translate concept art into a 3D asset rather than only follow technical steps."
      },
      {
        zh: "这组内容为后续继续补充更多道具、角色和材质细节提供了清晰的资产方向。",
        en: "This set creates a clear base for later expansion with more props, characters, and material breakdowns."
      }
    ],
    coverImage: asset("/projects/assets/stylized-character.png"),
    gallery: assetGallery,
    featured: true,
    detailAvailable: true,
    category: {
      zh: "3D 资产 / 角色道具",
      en: "3D assets / props and characters"
    },
    year: "2022 - 2025"
  },
  {
    slug: "interactive-logic-practice",
    title: {
      zh: "交互与视觉补充项目",
      en: "Interaction and Visual Supplement"
    },
    summary: {
      zh: "整合 NCDA 参赛作品、菜单设计、GAMEJAM 交互作品与 UE5 分镜镜头练习，作为补充模块展示我的视觉表达、快速实现和跨方向学习能力。",
      en: "A supplementary set that brings together NCDA contest submissions, menu design, a GAMEJAM interaction piece, and a UE5 storyboard clip to show visual communication, rapid implementation, and cross-disciplinary learning."
    },
    role: {
      zh: "将竞赛练习、版式设计、交互实验和引擎镜头练习集中整理为补充页，用来说明我不只做单一方向内容，而是持续在视觉、交互与实时引擎之间扩展。",
      en: "Collected contest work, layout design, interaction experiments, and engine-based storyboard practice into one supplement page to show range across visuals, interaction, and real-time tools."
    },
    tools: ["UE5", "Unity3D", "Photoshop", "Layout design", "Game Jam"],
    highlights: [
      {
        zh: "NCDA 参赛作品和菜单设计说明我具备基础视觉传达、版式组织和完成度意识，即使未获奖也属于真实输出。",
        en: "The NCDA submissions and menu design show practical visual communication and layout ability, even though they did not result in awards."
      },
      {
        zh: "GAMEJAM 交互作品说明我不仅停留在静态画面，也尝试过短周期内完成交互内容与玩法表达。",
        en: "The GAMEJAM piece shows that I moved beyond static visuals and tried to deliver interactive work under short development time."
      },
      {
        zh: "UE5 哥特风分镜镜头补充了镜头组织、节奏表达与引擎内氛围呈现能力。",
        en: "The UE5 gothic storyboard clip adds evidence of shot composition, pacing, and atmosphere building inside a real-time engine."
      }
    ],
    coverImage: asset("/projects/interaction/menu-design.jpg"),
    gallery: supportGallery,
    videoUrls: [
      {
        label: {
          zh: "GAMEJAM 交互作品",
          en: "GAMEJAM interaction piece"
        },
        url: asset("/projects/interaction/deep.mp4")
      },
      {
        label: {
          zh: "UE5 哥特风分镜镜头",
          en: "UE5 gothic storyboard clip"
        },
        url: asset("/projects/interaction/gothic.mp4")
      }
    ],
    featured: false,
    detailAvailable: true,
    category: {
      zh: "交互补充 / 视觉练习",
      en: "Interaction support / visual practice"
    },
    year: "2022 - 2025"
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
export const supportProject = projects.find((project) => !project.featured);
