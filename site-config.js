// ============================================================
// 个人主页配置文件 — 常驻暗色主题 · 真实研究与 COMSOL Stage 1 数据
// ============================================================
window.SITE_CONFIG = {
  profile: {
    nameEn: "Li Yi",
    nameNative: "Li Yi", // 如需在中文/日文模式下显示汉字姓名，直接修改此处
    githubUsername: "PhantomStar427",
    email: "amita.kawayi@gmail.com",
    cvUrl: "./cv.pdf",
    linkedinUrl: "",
    scholarUrl: ""
  },

  // 真实 COMSOL 6.3 Stage 1 剖面数据（Al 6061, f0 = 100 kHz, u0 = 1 μm, x ∈ [0, 100] μm）
  // 来源：stage1_ridge_vs_flat_corrected_profiles.csv（每 2 μm 采样 + 峰区加密）
  comsolStage1: {
    // [x_um, ridge_tau_kPa, ridge_sigma_MPa]
    points: [
      [0, 0.02, 0.30], [4, 0.81, 0.30], [8, 1.96, 0.30], [12, 3.90, 0.30],
      [16, 7.58, 0.30], [20, 14.63, 0.30], [24, 29.60, 0.31], [27, 54.50, 0.32],
      [29, 88.37, 0.35], [31, 156.60, 0.41], [32.5, 240.72, 0.51], [33.5, 324.91, 0.65],
      [34.5, 408.33, 0.86], [35.5, 435.23, 1.21], [36.5, 394.06, 1.50], [37.5, 320.41, 1.75],
      [39, 227.27, 1.99], [41, 141.42, 2.21], [43, 87.16, 2.35], [45, 51.65, 2.44],
      [47.5, 22.12, 2.50], [50, 0.07, 2.51], [52.5, 22.16, 2.50], [55, 51.66, 2.44],
      [57, 87.21, 2.35], [59, 141.52, 2.21], [61, 226.79, 1.99], [62.5, 320.16, 1.74],
      [63.5, 391.04, 1.50], [64.5, 425.49, 1.20], [65.5, 410.88, 0.86], [66.5, 325.94, 0.65],
      [67.5, 240.56, 0.51], [69, 156.60, 0.41], [71, 88.50, 0.35], [73, 54.56, 0.32],
      [76, 29.60, 0.31], [80, 14.63, 0.30], [84, 7.58, 0.30], [88, 3.91, 0.30],
      [92, 1.96, 0.30], [96, 0.82, 0.30], [100, 0.02, 0.30]
    ],
    flatSigmaMPa: 1.51
  },

  i18n: {
    en: {
      nav: {
        research: "Research",
        background: "Background",
        contact: "Contact"
      },
      hero: {
        kicker: "The University of Tokyo · Mechanical Engineering (M.Eng.)",
        headline: "Studying how ice lets go — from <em>molecular clusters</em> to <em>acoustic interfaces</em>.",
        intro: "I'm a master's student in Mechanical Engineering at the University of Tokyo (Shiomi Lab), having graduated in Energy & Environmental Systems Engineering from Zhejiang University (2022–2026). My work sits at the intersection of thermal engineering, interfacial mechanics, and functional materials.",
        figCaption: "Fig. 1 — Interactive cross-section sketch of my current thesis direction: elastic waves coupling across rigid micro-ridges and an ultra-thin low-interfacial-toughness (LIT) layer beneath ice. Click anywhere on the figure to send a pulse.",
        modeRidge: "Rigid Ridge + Ultra-thin LIT",
        modeFlat: "Flat Thick Soft Coating",
        pulseBtn: "Send Pulse"
      },
      comsolFig: {
        caption: "Fig. 2 — COMSOL 6.3 Stage 1 unit-cell result (f₀ = 100 kHz, u₀ = 1 μm, Al 6061 substrate). Hover along the interface to inspect local stress values.",
        tabShear: "Shear |τ_xy| (kPa)",
        tabPeel: "Normal |σ_y| (MPa)",
        legendRidge: "Rigid Ridge + 3 μm LIT",
        legendFlat: "Flat 30 μm PDMS",
        ridgeRegion: "Rigid Ridge (35–65 μm)",
        stats: [
          { label: "Peak Shear", val: "431 kPa", vs: "vs ~0 kPa (flat)" },
          { label: "Viscoelastic Loss", val: "0.77 W/m", vs: "vs 7.35 W/m (−90%)" },
          { label: "Interface ΔT", val: "0.18 K", vs: "vs 6.25 K (flat)" }
        ]
      },
      sections: {
        researchLabel: "01 — Research",
        researchTitle: "Selected Research",
        researchNote: "Three research projects I have actually worked on — from undergraduate field tests and molecular simulation to my current COMSOL modeling in Tokyo.",
        backgroundLabel: "02 — Background",
        backgroundTitle: "Education & Practice",
        eduHeading: "Academic Path",
        skillsHeading: "Tools, Experiments & Languages",
        honestNote: "On programming: I know Python and MATLAB fundamentals, and openly rely on AI tools to help write scripts, automate COMSOL sweeps, and build web pages like this one.",
        contactLabel: "03 — Correspondence",
        contactTitle: "Say hello.",
        contactBody: "Always happy to talk about interfacial de-icing, molecular simulations, coating characterization, or graduate life in Tokyo."
      },
      patent: {
        label: "Published Patent",
        title: "A Device and Method for Measuring Ice Adhesion Strength of Elastic Coatings under Periodic External Forces",
        meta: "Zhejiang University · CN202411903385.2 [P] · 2025-02-14"
      },
      footer: {
        built: "Warm ink editorial · Crafted with AI assistance"
      }
    },

    zh: {
      nav: {
        research: "研究经历",
        background: "背景与工具",
        contact: "联系"
      },
      hero: {
        kicker: "东京大学 · 机械工学专攻硕士在读（Shiomi Lab）",
        headline: "从<em>分子团簇</em>到<em>声学界面</em>，研究冰与材料的边界。",
        intro: "2022–2026 本科毕业于浙江大学能源与环境系统工程，目前在东京大学机械工学专攻攻读硕士学位。日常关注热工程、界面力学与功能材料，经历跨越风电除冰涂层实验、CO₂ 捕集分子模拟，以及手头正在推进的声波耦合低界面韧性（LIT）除冰仿真。",
        figCaption: "图 1 — 当前硕士课题机理示意：弹性波经刚性声学微脊耦合至超薄低界面韧性（LIT）冰-固界面，在微脊顶角集中剪切应力触发微裂纹。点击图面任意位置可激发声波脉冲。",
        modeRidge: "刚性微脊 + 超薄 LIT",
        modeFlat: "传统平铺软涂层",
        pulseBtn: "激发声波"
      },
      comsolFig: {
        caption: "图 2 — COMSOL 6.3 Stage 1 二维单胞仿真结果（f₀ = 100 kHz, u₀ = 1 μm, Al 6061 基底）。鼠标移至曲线上可读取各位置真实应力。",
        tabShear: "界面剪应力 |τ_xy| (kPa)",
        tabPeel: "界面法向应力 |σ_y| (MPa)",
        legendRidge: "刚性微脊 + 3 μm LIT",
        legendFlat: "纯平 30 μm PDMS",
        ridgeRegion: "刚性微脊区 (35–65 μm)",
        stats: [
          { label: "峰值剪应力", val: "431 kPa", vs: "纯平 ~0 kPa" },
          { label: "粘弹性损耗", val: "0.77 W/m", vs: "纯平 7.35 W/m（−90%）" },
          { label: "界面温升 ΔT", val: "0.18 K", vs: "纯平 6.25 K" }
        ]
      },
      sections: {
        researchLabel: "01 — 研究经历",
        researchTitle: "参与过的研究",
        researchNote: "这里只记录真正动手做过的三项研究，从本科实验与分子模拟到如今在东京推进的 COMSOL 多物理场建模。",
        backgroundLabel: "02 — 背景与工具",
        backgroundTitle: "教育轨迹与日常工具",
        eduHeading: "求学经历",
        skillsHeading: "实际使用的工具、实验与语言",
        honestNote: "关于编程：我掌握 Python 与 MATLAB 入门基础，日常会坦诚且高效地借助 AI 辅助写脚本、跑 COMSOL 自动化扫参，以及搭建像这样的静态主页。",
        contactLabel: "03 — 联络",
        contactTitle: "欢迎交流。",
        contactBody: "如果你对界面除冰、分子模拟、涂层老化表征或在东京的读研日常感兴趣，随时发邮件聊聊。"
      },
      patent: {
        label: "已公开专利",
        title: "一种周期外力作用下弹性涂层冰黏附强度测量装置及方法",
        meta: "浙江大学 · 专利号 CN202411903385.2 [P] · 2025-02-14 公开"
      },
      footer: {
        built: "深墨刊物排版 · 借助 AI 辅助构建"
      }
    },

    ja: {
      nav: {
        research: "研究経験",
        background: "経歴・スキル",
        contact: "連絡先"
      },
      hero: {
        kicker: "東京大学 大学院 機械工学専攻 修士課程（塩見研究室）",
        headline: "<em>分子クラスター</em>から<em>音響界面</em>まで、氷と材料の境界を探る。",
        intro: "浙江大学エネルギー・環境システム工学（2022–2026）を経て、東京大学大学院機械工学専攻に在籍しています。熱工学・界面力学・機能材料に関心があり、除氷コーティングの実験評価、CO₂ 回収アミンエアロゾルの分子シミュレーション、そして現在の音響波・低界面靭性（LIT）除氷モデリングに取り組んでいます。",
        figCaption: "図 1 — 現在の修士研究の概念スケッチ：剛性マイクロリッジを介して弾性波を極薄 LIT 界面へ導き、エッジ部に応力集中を生じさせます。図をクリックするとパルスを励振できます。",
        modeRidge: "剛性リッジ + 極薄 LIT",
        modeFlat: "従来の厚膜ソフト層",
        pulseBtn: "パルス励振"
      },
      comsolFig: {
        caption: "図 2 — COMSOL 6.3 Stage 1 単胞解析結果（f₀ = 100 kHz, u₀ = 1 μm, Al 6061 基板）。カーソルを合わせると界面位置ごとの応力値を確認できます。",
        tabShear: "界面せん断 |τ_xy| (kPa)",
        tabPeel: "界面垂直 |σ_y| (MPa)",
        legendRidge: "剛性リッジ + 3 μm LIT",
        legendFlat: "平坦 30 μm PDMS",
        ridgeRegion: "剛性リッジ領域 (35–65 μm)",
        stats: [
          { label: "最大せん断応力", val: "431 kPa", vs: "平坦 ~0 kPa" },
          { label: "粘弾性損失", val: "0.77 W/m", vs: "平坦 7.35 W/m (−90%)" },
          { label: "界面温度上昇 ΔT", val: "0.18 K", vs: "平坦 6.25 K" }
        ]
      },
      sections: {
        researchLabel: "01 — 研究経験",
        researchTitle: "取り組んだ研究",
        researchNote: "学部時代の実験・分子シミュレーションから、東京大学での COMSOL 連成解析まで、実際に携わった 3 つの研究テーマです。",
        backgroundLabel: "02 — 経歴とツール",
        backgroundTitle: "学歴・実務ツール",
        eduHeading: "学歴",
        skillsHeading: "ツール・実験経験・語学",
        honestNote: "プログラミングについて：Python・MATLAB の基礎に加え、スクリプト作成や COMSOL パラメータスイープの自動化には AI ツールを実務的に活用しています。",
        contactLabel: "03 — 連絡先",
        contactTitle: "お気軽にご連絡ください。",
        contactBody: "界面除氷、分子シミュレーション、コーティング評価、東京での研究生活など、メールや GitHub からどうぞ。"
      },
      patent: {
        label: "公開特許",
        title: "周期的外力下における弾性コーティングの氷着強度測定装置および方法",
        meta: "浙江大学 · CN202411903385.2 [P] · 2025-02-14 公開"
      },
      footer: {
        built: "墨調エディトリアル設計 · AI 支援により制作"
      }
    }
  },

  research: [
    {
      index: "I",
      accent: "vermilion",
      period: "2026 – Present",
      place: {
        en: "The University of Tokyo · Shiomi Lab",
        zh: "东京大学 · 塩見研究室（Shiomi Lab）",
        ja: "東京大学 · 塩見研究室"
      },
      role: {
        en: "M.Eng. Research · Ongoing",
        zh: "硕士课题 · 进行中",
        ja: "修士研究 · 進行中"
      },
      title: {
        en: "Rigid Acoustic Ridges & Ultra-thin LIT Coating for Acoustic-Wave De-icing",
        zh: "刚性声学微脊与超薄低界面韧性（LIT）涂层的声波耦合除冰",
        ja: "剛性音響リッジと極薄低界面靭性（LIT）被膜による音響波除氷"
      },
      summary: {
        en: "Conventional soft low-interfacial-toughness (LIT) coatings reduce static ice adhesion, yet their low acoustic impedance and viscoelastic damping absorb ultrasonic waves before they reach the ice interface. To resolve this softness–attenuation paradox, I am modeling an architected surface pairing periodic rigid ridges (Si, AlN, Si₃N₄, DLC) with a ~3 μm continuous LIT top layer so elastic waves concentrate shear stress at ridge corners and tunnel cracks along the low-toughness interface.",
        zh: "传统软质低界面韧性（LIT）涂层虽能降低静态脱冰韧性，但低声阻抗与粘弹性损耗会在高频声波到达冰界面前将其剧烈衰减。针对这一“软度-声衰减悖论”，目前正在构建“周期性刚性微脊（Si / AlN / Si₃N₄ / DLC）+ 约 3 μm 连续超薄 LIT 顶层”的异构表面，利用刚性骨架导波并在微脊顶角激发局部剪切应力集中，驱动界面裂纹沿低韧性表层快速扩展。",
        ja: "従来の柔軟な低界面靭性（LIT）被膜は静的氷着力を下げる一方、低音響インピーダンスと粘弾性減衰により超音波エネルギーを散逸させます。この矛盾を解くため、周期的な剛性マイクロリッジ（Si, AlN, Si₃N₄, DLC）と厚さ約 3 μm の極薄 LIT 層を組み合わせた複合界面を設計し、リッジ角部への応力集中による亀裂発生・進展を解析しています。"
      },
      progress: {
        en: "Current milestone: Completed Stage 1 COMSOL Multiphysics 2D unit-cell baseline controls, mesh convergence verification (~1.05%), and 10-material parameter sweeps across rigid ridge and LIT candidates.",
        zh: "当前进展：已完成 Stage 1 的 COMSOL 二维单胞对照建模、网格收敛性验证（约 1.05%），以及 10 组刚性微脊与 LIT 候选材料扫参。",
        ja: "現在の進捗：Stage 1 として COMSOL 2次元単胞モデルの対照解析、メッシュ収束確認（約 1.05%）、および 10 種の材料パラメータスイープを完了。"
      },
      hasComsolPlot: true,
      tags: ["COMSOL Multiphysics", "Acoustic-Structure Coupling", "Low Interfacial Toughness", "Ice Interface"]
    },
    {
      index: "II",
      accent: "sage",
      period: "2026",
      place: {
        en: "Zhejiang University",
        zh: "浙江大学",
        ja: "浙江大学"
      },
      role: {
        en: "B.Eng. Graduation Thesis",
        zh: "本科毕业论文",
        ja: "学部卒業論文"
      },
      title: {
        en: "Nucleation and Growth of Amine Emission Aerosols during CO₂ Capture",
        zh: "CO₂ 捕集过程中胺逃逸气溶胶成核与生长过程的 MD 与 DFT 研究",
        ja: "CO₂ 回収過程におけるアミン放出エアロゾルの核生成・成長に関する MD・DFT 研究"
      },
      summary: {
        en: "Amine-based chemical absorption is a leading post-combustion carbon capture route, yet volatile amine mist and aerosol emissions pose both environmental and operational challenges. Combining Molecular Dynamics (MD) and Density Functional Theory (DFT), this thesis examined molecular-scale interactions, cluster stability, and nucleation-growth pathways of escaping amine aerosols.",
        zh: "胺法化学吸收是主流的燃后碳捕集工艺，但吸收塔内的胺逃逸与气溶胶形成会带来溶剂损失与环境风险。毕业论文结合分子动力学（MD）与密度泛函理论（DFT），从分子尺度探究胺逃逸气溶胶的相互作用、团簇稳定性及成核生长机理。",
        ja: "アミン吸収法による CO₂ 回収で課題となる揮発アミンおよびエアロゾル放出に着目し、分子動力学（MD）と密度汎関数理論（DFT）を組み合わせて、分子間相互作用・クラスター安定性・核生成および成長プロセスを解析しました。"
      },
      progress: null,
      tags: ["Molecular Dynamics (MD)", "DFT", "CO₂ Capture", "Aerosol Nucleation"]
    },
    {
      index: "III",
      accent: "cobalt",
      period: "2024.8 – 2025",
      place: {
        en: "Zhejiang University",
        zh: "浙江大学",
        ja: "浙江大学"
      },
      role: {
        en: "Undergraduate Research Training · Advisors: Prof. Yonggang Zhou & Dr. Zhiliang Xue",
        zh: "本科科研训练 · 指导：周永刚教授、薛志亮博士后",
        ja: "学部研究トレーニング · 指導：周永剛教授・薛志亮研究員"
      },
      title: {
        en: "Aging Mechanism & Ice Adhesion of De-icing Elastic Coatings for Wind Turbine Blades",
        zh: "风力机叶片除冰弹性涂层老化机理与冰黏附研究",
        ja: "風力タービンブレード向け除氷弾性コーティングの劣化機構と氷着研究"
      },
      summary: {
        en: "Investigated environmental aging mechanisms and evaluation methods for de-icing elastic coatings on wind turbine blades. Conducted on-site sampling and ice adhesion strength testing, worked with SEM and TEM characterization, and designed a testing apparatus for measuring ice adhesion strength under periodic external forces — resulting in a published Chinese patent.",
        zh: "调研风力机叶片除冰弹性涂层的老化影响因素、机理与表征方法并参与设计老化试验；开展现场取样与涂层冰黏附强度测试，接触 SEM 与 TEM 表征分析，并设计改进了一套周期外力作用下的冰黏附强度测量装置，形成已公开专利。",
        ja: "風車ブレード用除氷弾性コーティングの劣化要因・評価手法を調査し、劣化試験設計、現場サンプリング、氷着強度測定、および SEM / TEM 観察を実施。周期的外力下での氷着強度測定装置を考案・執筆し、特許公開に至りました。"
      },
      progress: null,
      hasPatent: true,
      tags: ["Ice Adhesion Testing", "Coating Aging", "SEM / TEM", "Apparatus Design"]
    }
  ],

  education: [
    {
      period: "2026 – Present",
      school: {
        en: "The University of Tokyo",
        zh: "东京大学",
        ja: "東京大学 大学院"
      },
      degree: {
        en: "M.Eng., Department of Mechanical Engineering",
        zh: "机械工学专攻 · 硕士在读（M.Eng.）",
        ja: "工学系研究科 機械工学専攻 修士課程"
      },
      note: {
        en: "Shiomi Lab · Thermal Engineering & Interfacial De-icing",
        zh: "塩見研究室 · 热工程与界面除冰方向",
        ja: "塩見研究室 · 熱工学・界面除氷"
      }
    },
    {
      period: "2022.9 – 2026.6",
      school: {
        en: "Zhejiang University (ZJU)",
        zh: "浙江大学",
        ja: "浙江大学"
      },
      degree: {
        en: "B.Eng., Energy and Environmental Systems Engineering",
        zh: "能源与环境系统工程 · 工学学士",
        ja: "エネルギー・環境システム工学 学士"
      },
      note: {
        en: "Fluid Mechanics, Thermodynamics, Heat Transfer, Mechanical Design, Cryogenics",
        zh: "流体力学、工程热力学、传热学、机械设计、低温与制冷原理",
        ja: "流体力学、熱力学、伝熱工学、機械設計、極低温・冷凍工学"
      }
    }
  ],

  skills: [
    {
      label: { en: "Simulation & Engineering", zh: "仿真与工程软件", ja: "シミュレーション・工学" },
      value: "COMSOL Multiphysics, MD / DFT, ANSYS Fluent, AutoCAD, EES"
    },
    {
      label: { en: "Experimental", zh: "实验与表征", ja: "実験・評価" },
      value: "Ice Adhesion Strength Testing, Coating Aging Tests, SEM / TEM"
    },
    {
      label: { en: "Programming", zh: "编程与脚本", ja: "プログラミング" },
      value: "Python (Basics), MATLAB (Basics), AI-Assisted Coding"
    },
    {
      label: { en: "Languages", zh: "语言", ja: "語学" },
      value: "Chinese (Native) · English (TOEFL 103) · Japanese (JLPT N3)"
    }
  ]
};
