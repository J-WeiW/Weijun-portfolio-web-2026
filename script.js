const translations = {
  zh: {
    availability: "OPEN TO OPPORTUNITIES",
    ai0: "让 AI 成为创作能力，<em>而不只是生成工具。</em>",
    ai1: "AI 帮我更快地探索方向、排查问题和迭代原型，也能成为交互系统的一部分。我的判断标准是：它解决了什么问题，能否在可运行的原型里得到验证。",
    f1: "定义问题",
    f2: "AI 辅助发散",
    f3: "原型验证",
    f4: "设计决策",
    ai2: "拓展思路，<br>发现新的可能。",
    ai3: "在概念阶段利用生成式 AI 辅助资料归纳、创意发散与方案比较，快速探索不同的设计方向。我负责定义问题、筛选结果并建立设计判断，让 AI 帮助拓宽思路，而不是替代创作决策。",
    ai4: "加速制作，<br>把时间留给打磨。",
    ai5: "在开发过程中，使用 AI 辅助代码理解、脚本思路整理、技术问题排查与文档记录，缩短从问题出现到尝试解决的路径。所有关键实现仍通过 Unity / Unreal 等工具实际运行、调试和验证，确保结果可靠并符合项目需求。",
    ai6: "让 AI 进入<br>真实的交互情境。",
    ai7: "我尝试将 AI 从创作辅助延伸到作品本身：明确用户输入、模型处理、系统规则与反馈方式，再通过交互原型观察它是否真正改善体验。下面两个实验分别探索 AI 在游戏系统与混合现实场景中的应用。",
    ai8: "Aegis-Link · AI 战术指挥界面",
    ai9: "构建科幻战术指挥系统的网页交互原型，设计本地 / 云端模型配置与提示词工作流，探索 AI 如何理解战场状态、参与指挥决策并生成符合世界观的情境反馈。目前重点验证交互结构与系统体验。",
    ai10: "空间情境问答 · 本地 LLM 探索",
    ai11: "以 Quest 3 与本地 Ollama / Gemma 3 12B 为目标环境，探索从场景物体识别、上下文组织到视野内回答呈现的交互流程，关注空间信息如何触发 AI 响应，以及信息呈现的时机与可读性。",
    navHome: "首页", navApproach: "AI 赋能", navProjects: "作品案例", navAbout: "能力与背景", navContact: "联系我",
    heroEyebrow: "CREATIVE TECHNOLOGY / AI / INTERACTIVE SYSTEMS",
    heroRole: "创意技术设计",
    heroTagline: "通过技术实现设计，通过设计赋予技术体验。",
    heroIntro: "你好，我是 Weijun，我是一名专注于交互系统与 AI 创意技术的设计师，擅长将抽象概念转化为可运行的数字体验。从游戏机制与交互原型，到实时视觉系统与程序化生成，我结合设计思维、编程能力与实时开发工具，探索技术与用户体验之间的可能性。我相信，好的设计不仅应该被看见，更应该能够被体验、被交互，并真正运行起来。",
    heroWorkCta: "探索作品", heroResumeCta: "查看简历", heroSideCaption: "让技术成为体验的一部分。",
    approachTitle: '两个方向，<em>同一种工作方式。</em>',
    approachAside: '我关注体验目标与技术实现之间的连接，让想法尽早变成可以运行、测试和迭代的东西。',
    focusGameTitle: 'Technical<br>Game Design',
    focusGameDesc: '从玩家体验出发，梳理玩法规则、交互逻辑与系统反馈，并通过 Unity / Unreal 原型验证设计是否真正成立。',
    focusGameTags: 'GAMEPLAY LOGIC · PROTOTYPING · SYSTEMS',
    focusCreativeTitle: 'Creative<br>Technology',
    focusCreativeDesc: '结合代码、实时工具与生成方法，探索声音、数据、空间和视觉之间的关系，构建具有响应性的数字体验。',
    focusCreativeTags: 'CREATIVE CODING · REAL-TIME · GENERATIVE',
    focusBridgeTitle: 'Design thinking,<br>technical execution.',
    focusBridgeDesc: '我擅长在概念、视觉与开发之间切换：拆解需求、搭建原型、定位问题，并让不同专业的人能够围绕同一个可工作的结果协作。',
    projectsTitle: "精选<em>作品。</em>",
    projectsAside: "从游戏机制到生成式视觉，以下项目展示我如何将设计意图转化为交互逻辑与技术原型。",
    projectCountLabel: "SELECTED PROJECTS", filterAll: "全部", filterGame: "游戏系统", filterCreative: "创意技术",
    viewCase: '查看项目详情', watchVideo: '观看视频',
    aboutTitle: "关于我与<em>工作方法。</em>",
    aboutAside: "我不把设计与开发看作彼此独立的阶段，而是把它们视为反复验证、持续打磨的过程。",
    aboutStatement: "我喜欢把复杂的问题拆解成清晰的规则，再通过原型观察这些规则如何影响体验。",
    aboutPara1: "在游戏项目中，我关注机制是否易于理解、操作是否有明确反馈，以及系统能否支持预期的玩家行为。在创意技术项目中，我更关注技术媒介本身的表达能力，以及交互如何让抽象的数据或概念变得可感知。",
    aboutPara2: "我的工作方式通常从一个可验证的问题开始：明确目标、搭建最小原型、测试反馈，再逐步完善实现。我希望成为能够理解设计意图、也能参与技术落地的团队成员。",
    cap1Title: "交互与系统设计", cap1Desc: "交互流程、玩法规则、系统逻辑与操作反馈。",
    cap2Title: "技术原型开发", cap2Desc: "使用 Unity、Unreal Engine 与代码构建可测试的交互原型。",
    cap3Title: "程序化与实时视觉", cap3Desc: "程序化生成、实时视听交互与三维场景搭建。",
    cap4Title: "跨专业协作", cap4Desc: "连接设计与技术需求，整理实现流程并协助定位问题。",
    toolsetTitle: "TOOLS & TECHNOLOGIES", tool3d: "3D / REAL-TIME", toolCode: "PROGRAMMING", toolDesign: "DESIGN / WEB",
    toolNote: "工具熟悉度因项目需求而异；我更重视理解工具原理并将其用于解决具体问题。",
    educationTitle: "EDUCATION", edu1School: "OCAD University", edu1Degree: "Bachelor of Design · Digital Futures", edu1Note: "GPA: 3.3 / 4.0 · Top 20%",
    edu2School: "George Brown College", edu2Degree: "Advanced Diploma · Graphic & Digital Design",
    recognitionTitle: "RECOGNITION", award1Title: "Level Up Showcase · Third Place", award1Desc: "参与交互原型《Dust Bunny》的设计与开发。",
    award2Desc: "与实时引擎设计及交互体验相关的课程认证。", downloadResume: "查看完整 PDF 简历",
    contactTitle: "有想法？<br><em>一起把它做出来。</em>",
    contactDesc: "我正在寻找创意技术设计、AI 交互与原型开发相关的机会。欢迎交流项目、合作或工作机会。",
    locationText: "Creative Technology Design / AI-driven Interaction", backTop: "回到顶部"
  },
  en: {
    f4: "Decide as designer",
    f3: "Prototype &amp; test",
    f2: "Diverge with AI",
    f1: "Define the problem",
    ai11: "Targeting Quest 3 with Ollama / Gemma 3 12B, exploring the flow from object recognition and context to in-view answers, including timing and readability.",
    ai10: "Spatial Q&amp;A · local LLM exploration",
    ai9: "A web prototype of a sci-fi command system with local / cloud model settings and prompt workflows, exploring how AI reads battlefield state and responds in-world. Currently validating interaction structure.",
    ai8: "Aegis-Link · AI tactical command interface",
    ai7: "I explore AI inside the work itself: defining user input, model processing, system rules and feedback, then testing through prototypes whether it improves the experience.",
    ai6: "Bring AI into<br>real interactions.",
    ai5: "AI helps me read code, plan scripts, debug and document. Key implementations are still run, tested and verified in tools such as Unity and Unreal.",
    ai4: "Speed up production,<br>keep time for polish.",
    ai3: "I use generative AI to organise research, diverge on concepts and compare options. I define the problem, filter the results and make the design calls.",
    ai2: "Widen ideas,<br>find new possibilities.",
    ai1: "AI helps me explore directions, troubleshoot and iterate faster, and can be part of the interactive system itself. My test: what problem does it solve, and does a working prototype prove it?",
    ai0: "Making AI a creative capability, <em>not just a generator.</em>",
    availability: 'OPEN TO OPPORTUNITIES',
    navHome: 'Home', navApproach: "AI in Practice", navProjects: 'Selected Work', navAbout: 'Background', navContact: 'Contact',
    heroEyebrow: "CREATIVE TECHNOLOGY / AI / INTERACTIVE SYSTEMS",
    heroRole: "Creative Technology Design",
    heroTagline: "Technology that realises design. Design that shapes how technology feels.",
    heroIntro: "Hi, I'm Weijun, a designer focused on interaction systems and AI creative technology, turning abstract concepts into working digital experiences. From game mechanics and interaction prototypes to real-time visuals and procedural generation, I combine design thinking, programming and real-time tools to explore what connects technology and user experience. Good design should not only be seen; it should be experienced, interacted with, and actually run.",
    heroWorkCta: 'Explore Selected Work', heroResumeCta: 'View Résumé', heroSideCaption: "Make technology part of the experience.",
    approachTitle: 'Two directions.<br><em>One way of working.</em>',
    approachAside: 'I connect experience goals with technical implementation, turning early ideas into things that can be run, tested, and iterated on.',
    focusGameTitle: 'Technical<br>Game Design',
    focusGameDesc: 'Starting from player experience, I shape gameplay rules, interaction logic, and system feedback, then use Unity or Unreal prototypes to test whether the design works in practice.',
    focusGameTags: 'GAMEPLAY LOGIC · PROTOTYPING · SYSTEMS',
    focusCreativeTitle: 'Creative<br>Technology',
    focusCreativeDesc: 'Using code, real-time tools, and generative methods, I explore relationships between sound, data, space, and visuals to build responsive digital experiences.',
    focusCreativeTags: 'CREATIVE CODING · REAL-TIME · GENERATIVE',
    focusBridgeTitle: 'Design thinking,<br>technical execution.',
    focusBridgeDesc: 'I move between concept, visual direction, and development: breaking down requirements, building prototypes, troubleshooting, and helping different disciplines work toward a shared, functioning result.',
    projectsTitle: 'Selected <em>work.</em>',
    projectsAside: 'From gameplay mechanics to generative visuals, these projects show how I translate design intent into interaction logic and technical prototypes.',
    projectCountLabel: 'SELECTED PROJECTS', filterAll: 'All', filterGame: 'Game Systems', filterCreative: 'Creative Tech',
    viewCase: 'View Case Study', watchVideo: 'Watch Video',
    aboutTitle: 'About & <em>approach.</em>',
    aboutAside: 'I see design and development not as separate phases, but as an iterative process of testing, learning, and refinement.',
    aboutStatement: 'I like breaking complex problems into clear rules, then using prototypes to see how those rules shape an experience.',
    aboutPara1: 'In game projects, I focus on whether mechanics are understandable, whether interactions provide clear feedback, and whether the system supports the intended player behaviour. In creative technology projects, I explore the expressive potential of technical media and how interaction can make abstract data or ideas tangible.',
    aboutPara2: 'My process usually starts with a question that can be tested: define the goal, build a small working prototype, evaluate the feedback, and refine the implementation. I aim to contribute as a teammate who understands design intent and can take part in making it real.',
    cap1Title: 'Interaction & System Design', cap1Desc: 'Interaction flows, gameplay rules, system logic, and input feedback.',
    cap2Title: 'Technical Prototyping', cap2Desc: 'Building testable interactive prototypes with Unity, Unreal Engine, and code.',
    cap3Title: 'Procedural & Real-Time Visuals', cap3Desc: 'Procedural generation, real-time audio-visual interaction, and 3D scene building.',
    cap4Title: 'Cross-Disciplinary Collaboration', cap4Desc: 'Connecting design and technical needs, organizing implementation, and troubleshooting.',
    toolsetTitle: 'TOOLS & TECHNOLOGIES', tool3d: '3D / REAL-TIME', toolCode: 'PROGRAMMING', toolDesign: 'DESIGN / WEB',
    toolNote: 'My experience varies by tool and project. I focus on understanding the underlying workflow and applying the right tool to a concrete problem.',
    educationTitle: 'EDUCATION', edu1School: 'OCAD University', edu1Degree: 'Bachelor of Design · Digital Futures', edu1Note: 'GPA: 3.3 / 4.0 · Top 20%',
    edu2School: 'George Brown College', edu2Degree: 'Advanced Diploma · Graphic & Digital Design',
    recognitionTitle: 'RECOGNITION', award1Title: 'Level Up Showcase · Third Place', award1Desc: 'Contributed to the design and development of the interactive prototype Dust Bunny.',
    award2Desc: 'Course certificate related to real-time engine design and interactive experience.', downloadResume: 'View Full Résumé PDF',
    contactTitle: 'Have an idea?<br><em>Let’s make it work.</em>',
    contactDesc: "I'm looking for opportunities in creative technology design, AI interaction and prototyping. Feel free to reach out.",
    locationText: "Creative Technology Design / AI-driven Interaction", backTop: 'Back to top'
  }
};

const projects = [
  {
    id: 'umwelt', year: '2026', filter: ['creative'], role: { zh: '空间交互 / WebGL', en: 'Spatial Interaction / WebGL' },
    title: { zh: '算法环境界 (Umwelt)', en: 'The Algorithmic Umwelt' },
    desc: {
      zh: '构建基于浏览器的实时交互体验。结合 Three.js 与音频频谱分析，将不可见的数据环境转化为可视、可互动的系统反馈。',
      en: 'A browser-based real-time interactive experience. Using Three.js and audio spectrum analysis, the project translates an invisible data environment into visual and interactive system feedback.'
    },
    tags: ['Three.js', 'Web Audio', 'WebGL', 'Interaction'],
    video: 'assets/ai_view_preview.mp4', pdf: 'assets/The Algorithmic Umwelt.pdf'
  },
  {
    id: 'sonic', year: '2026', filter: ['creative'], role: { zh: '音视觉交互 / TouchDesigner', en: 'Audio-Visual / TouchDesigner' },
    title: { zh: '声纹罗夏', en: 'Sonic Rorschach' },
    desc: {
      zh: '基于 TouchDesigner 开发的音频可视化交互系统。将实时声波转化为类似罗夏墨迹测试的动态对称图案，探索听觉与生成视觉之间的感知联系。',
      en: 'An audio-visual interactive system built in TouchDesigner. It transforms real-time sound into dynamic, symmetrical patterns reminiscent of Rorschach inkblots, exploring the perceptual relationship between sound and generative visuals.'
    },
    tags: ['TouchDesigner', 'Audio-Visual', 'Generative Art'],
    video: 'assets/Sonic_Rorschach.mp4', pdf: 'assets/Sonic_Rorschach.pdf'
  },
  {
    id: 'stacs', year: '2026', filter: ['game'], role: { zh: '系统交互 / 战术模拟', en: 'System Interaction / Tactical Simulation' },
    title: { zh: 'S.T.A.C.S. 战术系统', en: 'S.T.A.C.S. Tactical System' },
    desc: {
      zh: '战术博弈游戏原型，围绕指挥逻辑与交互系统展开。重点处理高密度信息环境下的信息组织、界面操作与反馈架构。',
      en: 'A tactical strategy game prototype built around command logic and interactive systems, with a focus on information hierarchy, interface operation, and feedback in a high-density tactical environment.'
    },
    tags: ['Tactics', 'Browser-Based', 'System UI', 'Game Design'],
    video: 'assets/STACS_preview.mp4', pdf: 'assets/STACS.pdf'
  },
  {
    id: 'pathfinding', year: '2026', filter: ['creative'], role: { zh: '算法生成 / 视觉系统', en: 'Generative Systems / Visual Design' },
    title: { zh: '流光巡径', en: 'Flowing Light Pathfinding' },
    desc: {
      zh: '探索数字生命的生长形态。使用 Houdini 构建程序化寻路系统，将算法规则转译为具有随机变化与视觉节奏的生成图像。',
      en: 'An exploration of digital growth patterns. A procedural pathfinding system built in Houdini translates algorithmic rules into generative visuals shaped by variation and rhythm.'
    },
    tags: ['Houdini', 'Procedural', 'Algorithms', 'Generative Art'],
    video: 'assets/The Pathfinding Mold.mp4', pdf: 'assets/The Pathfinding Mold.pdf'
  },
  {
    id: 'dust-bunny', year: '2026', filter: ['game'], role: { zh: '游戏体验 / 环境交互', en: 'Gameplay Experience / Interaction' },
    title: { zh: '灰尘精灵', en: 'Dust Bunny' },
    desc: {
      zh: '以空间探索为主导的游戏原型。围绕角色三维控制与“吸附”机制进行设计，关注物理反馈是否符合玩家预期，以及操作与反馈之间的连贯性。',
      en: 'A spatial exploration game prototype. The project explores 3D character control and an absorption mechanic, focusing on how physical feedback aligns with player expectations and supports a coherent interaction loop.'
    },
    tags: ['Unity', 'Prototyping', 'Gameplay', 'Interaction'],
    video: 'assets/Dust Bunny Preview.mp4', pdf: 'assets/Dust Bunny-Design-Document.pdf'
  },
  {
    id: 'ufo-run', year: '2025', filter: ['game'], role: { zh: '交互原型 / C# 开发', en: 'Interactive Prototype / C#' },
    title: { zh: 'UFO RUN', en: 'UFO RUN' },
    desc: {
      zh: '基于 C# 构建的交互物理原型。设计磁力吸收机制与动态收集反馈，通过持续的交互循环验证操作节奏与体验连贯性。',
      en: 'An interactive physics prototype built with C#. It features a magnetic absorption mechanic and dynamic collection feedback, using repeated interaction loops to explore pacing and continuity.'
    },
    tags: ['Unity 3D', 'C#', 'Physics', 'Interaction'],
    video: 'assets/Boba UFO.mp4', pdf: 'assets/UFO Game-Design-Document.pdf'
  },
  {
    id: 'entropy', year: '2026', filter: ['creative'], role: { zh: '视觉表现 / 程序化特效', en: 'Visual Effects / Procedural' },
    title: { zh: '逆熵重构', en: 'Entropy & Rebirth' },
    desc: {
      zh: '程序化物理特效实验。使用 Houdini 探索柔体破坏与时间倒流效果，将复杂的模拟过程转化为可感知的视觉变化。',
      en: 'A procedural physics and visual effects study in Houdini, exploring soft-body destruction and time reversal to turn complex simulations into perceptible visual transformations.'
    },
    tags: ['Houdini', 'VFX', 'Procedural', 'Technical Art'],
    video: 'assets/particle time distortion.mp4', pdf: 'assets/Entropy and the Reconstruction of Time.pdf'
  },
  {
    id: 'rainy-night', year: '2025', filter: ['creative', 'game'], role: { zh: '场景搭建 / Unreal Engine 5', en: 'Environment Blockout / Unreal Engine 5' },
    title: { zh: '夜雨迷城', en: 'Rainy Night Toronto' },
    desc: {
      zh: '基于 Unreal Engine 5 的实时场景搭建。通过 Blockout、环境粒子与实时光照配置，建立具有氛围感的三维空间体验。',
      en: 'A real-time environment built in Unreal Engine 5. Blockout, environmental particles, and real-time lighting were used to establish an atmospheric 3D space.'
    },
    tags: ['Unreal Engine 5', 'Level Blockout', 'Niagara', 'Lighting'],
    video: 'assets/Rainday Toronto.mp4', pdf: 'assets/Realtime Cinematic + Sound Project_Project Description Document.pdf'
  }
];

let currentLang = 'zh';
let activeFilter = 'all';
let projectVideoObserver = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function renderProjects() {
  const container = document.getElementById('project-grid');
  const visibleProjects = projects.filter(project => activeFilter === 'all' || project.filter.includes(activeFilter));
  document.getElementById('project-count').textContent = String(visibleProjects.length).padStart(2, '0');
  container.innerHTML = visibleProjects.map((project, index) => {
    const title = project.title[currentLang];
    const role = project.role[currentLang];
    const description = project.desc[currentLang];
    const tags = project.tags.map(tag => `<span class="project-tag">${escapeHTML(tag)}</span>`).join('');
    return `
      <article class="project-card">
        <a class="project-media" href="${escapeHTML(project.video)}" target="_blank" rel="noopener" aria-label="${escapeHTML((currentLang === 'zh' ? '观看视频：' : 'Watch video: ') + title)}">
          <span class="media-placeholder"><i></i><span>${currentLang === 'zh' ? '正在加载' : 'Loading'}</span></span>
          <video src="${escapeHTML(project.video)}#t=0.1" loop muted playsinline preload="metadata" aria-hidden="true"></video>
          <span class="media-index">${String(index + 1).padStart(2, '0')} / ${String(visibleProjects.length).padStart(2, '0')}</span>
          <span class="media-action"><i class="ph ph-arrow-up-right"></i></span>
        </a>
        <div class="project-content">
          <div class="project-meta"><span class="project-category">${escapeHTML(role)}</span><span>${escapeHTML(project.year)}</span></div>
          <h3 class="project-title">${escapeHTML(title)}</h3>
          <p class="project-description">${escapeHTML(description)}</p>
          <div class="project-tags">${tags}</div>
          <div class="project-links">
            <a class="project-link" href="${escapeHTML(project.pdf)}" target="_blank" rel="noopener"><span>${escapeHTML(translations[currentLang].viewCase)}</span><i class="ph ph-arrow-up-right"></i></a>
            <a class="project-link" href="${escapeHTML(project.video)}" target="_blank" rel="noopener"><span>${escapeHTML(translations[currentLang].watchVideo)}</span><i class="ph ph-play"></i></a>
          </div>
        </div>
      </article>`;
  }).join('');

  if (projectVideoObserver) projectVideoObserver.disconnect();
  const projectVideos = container.querySelectorAll('video');
  projectVideos.forEach(video => {
    const box = video.parentElement;
    const ready = () => box.classList.add('is-loaded');
    video.addEventListener('loadeddata', ready, { once: true });
    video.addEventListener('playing', ready, { once: true });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.addEventListener('loadedmetadata', ready, { once: true });
    }
    video.addEventListener('error', () => {
      video.style.display = 'none';
      box.classList.add('is-error');
      box.querySelector('.media-placeholder span').textContent = currentLang === 'zh' ? '预览暂时无法加载' : 'Preview unavailable';
    }, { once: true });
  });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    projectVideoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.play().catch(() => {});
        else entry.target.pause();
      });
    }, { threshold: 0.25 });
    projectVideos.forEach(video => projectVideoObserver.observe(video));
  }
}

function setLang(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (translations[lang][key] !== undefined) element.innerHTML = translations[lang][key];
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  renderProjects();
}

function initNavigation() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const toggle = document.getElementById('menu-toggle');
  const close = document.getElementById('sidebar-close');

  function openMenu() {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation');
    document.body.classList.add('menu-open');
    close.focus();
  }
  function closeMenu() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  }
  toggle.addEventListener('click', () => sidebar.classList.contains('open') ? closeMenu() : openMenu());
  close.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  sidebar.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && sidebar.classList.contains('open')) closeMenu(); });
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLang(button.dataset.lang)));
}

function initFilters() {
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('active', item === button));
      renderProjects();
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(item => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  items.forEach(item => observer.observe(item));
}

function initParticles() {
  const canvas = document.getElementById('interactive-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: null, y: null, radius: 155 };
  let particles = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationId = null;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.baseX = this.x;
      this.baseY = this.y;
      this.radius = Math.random() * 1.35 + .65;
      this.density = Math.random() * 3 + 1;
      this.driftX = (Math.random() - .5) * .16;
      this.driftY = (Math.random() - .5) * .16;
    }
    shift(distance) {
      const span = height + 40;
      const next = (((this.baseY + distance + 20) % span) + span) % span - 20;
      this.y += next - this.baseY;
      this.baseY = next;
    }
    update() {
      this.baseX += this.driftX;
      this.baseY += this.driftY;
      if (this.baseX < -20 || this.baseX > width + 20) this.driftX *= -1;
      if (this.baseY < -20 || this.baseY > height + 20) this.driftY *= -1;

      if (pointer.x !== null && pointer.y !== null) {
        const dx = pointer.x - this.x;
        const dy = pointer.y - this.y;
        const distance = Math.max(0.001, Math.hypot(dx, dy));
        if (distance < pointer.radius) {
          const force = (pointer.radius - distance) / pointer.radius;
          this.x -= (dx / distance) * force * this.density * 2.1;
          this.y -= (dy / distance) * force * this.density * 2.1;
        } else {
          this.x += (this.baseX - this.x) * .035;
          this.y += (this.baseY - this.y) * .035;
        }
      } else {
        this.x += (this.baseX - this.x) * .035;
        this.y += (this.baseY - this.y) * .035;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(26, 26, 26, .48)';
      ctx.fill();
    }
  }

  function resizeCanvas() {
    const oldWidth = width || window.innerWidth;
    const oldHeight = height || window.innerHeight;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (particles.length) {
      const sx = width / oldWidth;
      const sy = height / oldHeight;
      particles.forEach(p => { p.x *= sx; p.baseX *= sx; p.y *= sy; p.baseY *= sy; });
    } else {
      const count = width < 700 ? 48 : width < 1100 ? 78 : 112;
      particles = Array.from({ length: count }, () => new Particle());
    }
    drawFrame();
  }

  function connectParticles() {
    const maxDistance = 125;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.hypot(dx, dy);
        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * .19;
          let nearPointer = false;
          if (pointer.x !== null && pointer.y !== null) {
            nearPointer = Math.hypot(pointer.x - (a.x + b.x) / 2, pointer.y - (a.y + b.y) / 2) < pointer.radius * 1.15;
          }
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = nearPointer ? `rgba(255, 69, 0, ${opacity + .1})` : `rgba(26, 26, 26, ${opacity})`;
          ctx.lineWidth = nearPointer ? 1 : .65;
          ctx.stroke();
        }
      }
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(particle => particle.draw());
    connectParticles();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(particle => { particle.update(); particle.draw(); });
    connectParticles();
    if (!reduceMotion && !document.hidden) animationId = window.requestAnimationFrame(animate);
  }

  let lastScroll = window.scrollY;
  window.addEventListener('scroll', () => {
    const delta = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (reduceMotion) return;
    // 不同粒子移动速度不同，形成视差层次
    particles.forEach(p => p.shift(-delta * (.15 + p.density * .12)));
  }, { passive: true });
  window.addEventListener('pointermove', event => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { pointer.x = null; pointer.y = null; });
  window.addEventListener('resize', resizeCanvas, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animationId) cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!reduceMotion && animationId === null) {
      animate();
    }
  });

  resizeCanvas();
  if (reduceMotion) drawFrame();
  else animate();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('current-year').textContent = new Date().getFullYear();
  initNavigation();
  initFilters();
  setLang('zh');
  initReveal();
  initParticles();
});
