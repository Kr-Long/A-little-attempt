import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BookOpen, ChevronDown, Clock3, Menu, Sparkles, X } from "lucide-react";

const chapters = [
  { id: "preface", label: "序 · 关于这份文档", time: "2 min" },
  { id: "one", label: "壹 · 技术洪流", time: "5 min" },
  { id: "two", label: "贰 · 标准化的人", time: "7 min" },
  { id: "three", label: "叁 · 超级普通人", time: "7 min" },
  { id: "four", label: "肆 · 不可替代之物", time: "6 min" },
  { id: "five", label: "伍 · 普通人的答案", time: "6 min" },
  { id: "appendix", label: "金句索引 · 后记", time: "3 min" },
];

const quotes = [
  "被淘汰的，从来不是普通人，而是不愿重新学习的人。",
  "AI先替代的不是贫穷，而是标准化。",
  "真正值钱的能力，不是会不会做，而是知道什么是好的。",
  "未来不是AI替代人，而是会用AI的人替代不会用AI的人。",
  "人类最后的竞争力，也许不是效率，而是真实。",
  "技术从不等待任何人，但它也从不拒绝重新出发的人。",
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function Particles() {
  const dots = useMemo(
    () =>
      Array.from({ length: 52 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: Math.random() * 8,
        duration: 5 + Math.random() * 10,
        size: 1 + Math.random() * 2.5,
        opacity: 0.15 + Math.random() * 0.45,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(185,150,35,0.13),rgba(7,6,3,0.45)_32%,rgba(4,3,2,0.98)_76%)]" />
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#b99623]/45 to-transparent shadow-[0_0_32px_rgba(185,150,35,0.8)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(185,150,35,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(185,150,35,.18)_1px,transparent_1px)] [background-size:84px_84px]" />
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full bg-[#b99623]"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            opacity: d.opacity,
          }}
          animate={{ y: [-8, 8, -8], opacity: [d.opacity * 0.5, d.opacity, d.opacity * 0.5] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20200%20200%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22/%3E%3C/filter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23n)%22%20opacity%3D%220.4%22/%3E%3C/svg%3E')] opacity-[0.045] mix-blend-screen" />
    </div>
  );
}

function Header({ onMenu }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex items-start justify-between px-5 py-5 text-[#b99623] md:px-10 md:py-8">
      <div className="tracking-[0.35em]">
        <div className="text-xs font-semibold md:text-sm">HOPER · 希望者</div>
        <div className="mt-2 text-[10px] opacity-55 md:text-xs">文库 Vol.002 · 2026.05.24</div>
      </div>
      <div className="hidden text-xs tracking-[0.45em] opacity-60 md:block">MMXXVI</div>
      <button onClick={onMenu} className="rounded-full border border-[#b99623]/30 p-2 md:hidden" aria-label="打开目录">
        <Menu size={18} />
      </button>
    </header>
  );
}

function Sidebar({ active, open, onClose }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const pct = useTransform(progress, (v) => `${Math.round(v * 100)}%`);

  return (
    <aside
      className={`fixed left-0 top-0 z-50 h-full w-[292px] border-r border-[#b99623]/20 bg-[#080703]/92 backdrop-blur-xl transition-transform duration-500 md:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <button onClick={onClose} className="absolute right-4 top-4 text-[#b99623] md:hidden" aria-label="关闭目录">
        <X size={18} />
      </button>
      <div className="border-b border-[#b99623]/20 px-8 py-10 text-[#b99623]">
        <div className="text-sm font-semibold tracking-[0.38em]">HOPER · 希望者</div>
        <div className="mt-2 text-xs opacity-55">文库 Vol.002 · AI时代</div>
      </div>
      <nav className="py-8">
        {chapters.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            onClick={onClose}
            className={`group flex items-center justify-between border-l-2 px-8 py-4 text-sm tracking-[0.14em] transition ${
              active === c.id
                ? "border-[#b99623] bg-[#b99623]/10 text-[#d2ad30]"
                : "border-transparent text-[#b99623]/62 hover:bg-[#b99623]/5 hover:text-[#d2ad30]"
            }`}
          >
            <span className="flex items-center gap-3">
              <BookOpen size={14} />
              {c.label}
            </span>
            <span className="text-[10px] opacity-45">{c.time}</span>
          </a>
        ))}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 border-t border-[#b99623]/20 p-8 text-[#b99623]">
        <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.35em]">
          <span>READING</span>
          <motion.span>{pct}</motion.span>
        </div>
        <div className="h-px w-full bg-[#b99623]/20">
          <motion.div className="h-px bg-[#b99623]" style={{ scaleX: progress, transformOrigin: "0% 50%" }} />
        </div>
      </div>
    </aside>
  );
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[69] hidden h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(209,170,37,0.18)_0%,rgba(185,150,35,0.09)_34%,transparent_68%)] blur-[2px] mix-blend-screen md:block"
        animate={{ x: pos.x - 56, y: pos.y - 56, opacity: visible ? 0.95 : 0, scale: pressed ? 0.92 : 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 22, mass: 0.28 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[68] hidden h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(185,150,35,0.09)_0%,rgba(185,150,35,0.03)_38%,transparent_72%)] blur-md mix-blend-screen md:block"
        animate={{ x: pos.x - 104, y: pos.y - 104, opacity: visible ? 0.8 : 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 18, mass: 0.35 }}
      />
    </>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 38, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TitlePanel({ id, mark, eyebrow, title, subtitle }) {
  return (
    <section id={id} className="relative flex min-h-screen items-center justify-center px-6 py-28 md:ml-[292px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(185,150,35,0.14),transparent_36%)]" />
      <Reveal className="relative mx-auto max-w-5xl text-center">
        <div className="mb-6 text-xs uppercase tracking-[0.65em] text-[#b99623]">{eyebrow}</div>
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[12rem] font-black leading-none text-[#b99623]/10 md:text-[18rem]">
          {mark}
        </div>
        <h2 className="font-serif text-5xl leading-tight text-[#f2ead9] md:text-7xl">{title}</h2>
        <div className="mx-auto my-8 h-px w-20 bg-[#b99623]/55" />
        <p className="text-base tracking-[0.28em] text-[#b99623] md:text-xl">{subtitle}</p>
      </Reveal>
    </section>
  );
}

function ArticleSection({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative px-6 py-28 md:ml-[292px] md:px-16 lg:px-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="mb-16 flex items-center gap-5 text-xs uppercase tracking-[0.5em] text-[#b99623]">
            <span>{eyebrow}</span>
            <span className="h-px flex-1 bg-[#b99623]/25" />
          </div>
          <h2 className="mb-14 font-serif text-4xl leading-tight text-[#f2ead9] md:text-6xl">{title}</h2>
        </Reveal>
        <div className="space-y-8 text-lg leading-[2.2] text-[#d8d0bf]/88 md:text-xl md:leading-[2.25]">{children}</div>
      </div>
    </section>
  );
}

function PullQuote({ children }) {
  return (
    <Reveal className="my-14 border-l border-[#b99623] py-3 pl-8 font-serif text-3xl italic leading-[1.65] text-[#d1aa25] md:text-5xl">
      {children}
    </Reveal>
  );
}

function Golden({ children }) {
  return <span className="text-[#d1aa25]">{children}</span>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const active = useActiveSection(chapters.map((c) => c.id));

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050401] text-[#e9e0cc] selection:bg-[#b99623] selection:text-black">
      <Particles />
      <CursorGlow />
      <Header onMenu={() => setMenu(true)} />
      <Sidebar active={active} open={menu} onClose={() => setMenu(false)} />

      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center md:ml-[292px]">
        <Reveal className="max-w-6xl">
          <div className="mb-8 text-xs uppercase tracking-[0.75em] text-[#b99623]">AI · ORDINARY PEOPLE · FUTURE</div>
          <h1 className="font-serif text-5xl leading-tight text-[#f5eddd] md:text-8xl lg:text-9xl">
            没有人，<br className="md:hidden" />
            真正被淘汰
          </h1>
          <div className="mx-auto my-9 h-px w-28 bg-[#b99623]/65" />
          <p className="text-lg tracking-[0.22em] text-[#b99623] md:text-2xl">被淘汰的，从来不是普通人。是不愿重新学习的人。</p>
          <a href="#preface" className="mx-auto mt-20 inline-flex items-center gap-3 border border-[#b99623]/55 px-10 py-4 text-sm tracking-[0.3em] text-[#b99623] transition hover:bg-[#b99623]/10">
            开始阅读 <ChevronDown size={16} />
          </a>
        </Reveal>
        <div className="absolute bottom-8 right-8 hidden text-xs tracking-[0.28em] text-[#b99623]/55 md:block">约 3000 字 · 适合深夜阅读</div>
      </section>

      <TitlePanel id="preface" mark="序" eyebrow="PREFACE" title="关于这份文档" subtitle="一篇写给普通人的AI时代说明书" />

      <ArticleSection id="one" eyebrow="CHAPTER 01 · 技术洪流" title="每一次新技术到来，人们都以为世界要结束了。">
        <Reveal>
          <p>
            当蒸汽机第一次轰鸣，手工业者感到恐惧；当电力照亮城市，旧工厂的秩序被重新拆开；当互联网进入办公室，很多人也曾相信“现实世界会被虚拟世界吞掉”。可是历史反复证明一件事：
            <Golden>技术革命从不只是毁灭，它也会重新分配机会。</Golden>
          </p>
        </Reveal>
        <Reveal>
          <p>
            AI时代之所以让人焦虑，是因为它第一次不只替代体力劳动，还开始进入写作、设计、客服、数据分析、编程、教育这些看起来更“体面”的领域。过去我们以为，只要坐在办公室里，只要拥有一项稳定技能，就能抵挡机器。现在人们突然发现，机器已经站在办公桌旁边，而且学得比想象中更快。
          </p>
        </Reveal>
        <PullQuote>AI不是一阵风。它更像一场新的气候。</PullQuote>
        <Reveal>
          <p>
            但问题不该是“普通人会不会被AI淘汰”。这个问题太绝望，也太粗糙。真正该问的是：<Golden>AI会淘汰普通人身上的什么？又会放大普通人身上的什么？</Golden>
            答案藏在每一次技术革命的深处：被淘汰的通常不是人本身，而是某种过时的工作方式、思考方式和生存方式。
          </p>
        </Reveal>
        <Reveal>
          <p>查尔斯·达尔文曾说，能够生存下来的并不是最强壮的，也不是最聪明的，而是最能适应变化的。放在AI时代，这句话仍然锋利。一个人不需要一夜之间变成科学家、程序员、资本家；但他必须承认，原来的地图已经不够用了。</p>
        </Reveal>
      </ArticleSection>

      <TitlePanel id="two" mark="壹" eyebrow="COMPOUND · ATTENTION · SOUL" title="AI先替代标准化的人" subtitle="重复 · 流程 · 可预测" />

      <ArticleSection id="two-text" eyebrow="CHAPTER 02 · 标准化的人" title="真正危险的，不是你普通，而是你太像模板。">
        <Reveal>
          <p>AI最擅长处理的，是可以被拆解、可以被复制、可以被评价、可以被批量生产的事情。标准化客服、基础文案、简单海报、数据录入、低难度翻译、流水线式短视频脚本，这些工作并非没有价值，而是它们的价值越来越容易被软件低成本完成。</p>
        </Reveal>
        <Reveal>
          <p>
            所以AI时代最残酷的真相是：<Golden>机器优先替代的不是穷人，而是标准化的人。</Golden>
            一个人如果只会按流程执行，只会把别人的信息换一种说法，只会等待任务、完成任务、提交任务，那么他的竞争对手就不再只是同龄人，而是一整套不会疲惫、不会请假、不会抱怨的自动化系统。
          </p>
        </Reveal>
        <PullQuote>未来的文盲，不是不识字的人，而是不会学习、不会忘记、不会重新学习的人。</PullQuote>
        <Reveal>
          <p>阿尔文·托夫勒这句话在今天被频繁提起，并不是因为它好听，而是因为它准确。很多岗位不会在一夜之间消失，却会慢慢变薄：原本需要五个人完成的工作，变成一个人带着AI完成；原本需要三天交付的内容，变成三小时出初稿；原本靠熟练度吃饭的人，开始被工具的熟练度追上。</p>
        </Reveal>
        <Reveal>
          <p>这不是对普通人的否定。恰恰相反，它提醒我们：普通人最该守住的不是某个具体岗位，而是自己继续进化的能力。岗位会变，行业会变，公司会变，但一个能学习、能判断、能表达、能协作的人，不会轻易被时代删除。</p>
        </Reveal>
      </ArticleSection>

      <TitlePanel id="three" mark="贰" eyebrow="SUPER · INDIVIDUAL" title="普通人第一次拥有了公司级能力" subtitle="低成本 · 高效率 · 一人团队" />

      <ArticleSection id="three-text" eyebrow="CHAPTER 03 · 超级普通人" title="AI不是只带来失业，也带来一种新的放大。">
        <Reveal>
          <p>过去，一个普通人想做一件像样的事，往往需要团队：有人写方案，有人做图，有人剪视频，有人做网站，有人投放，有人运营。今天，一个会使用AI的人，已经可以在一个晚上完成过去小团队几天的初稿工作。</p>
        </Reveal>
        <Reveal>
          <p>一个学生可以用AI建立自己的作品集；一个小工作室可以在短时间内给甲方提供多套视觉方案；一个独立创作者可以同时完成选题、脚本、配图、配音、剪辑和发布；一个创业者可以先用AI验证产品，再决定是否投入真正成本。</p>
        </Reveal>
        <PullQuote>未来不是AI替代人，而是会用AI的人替代不会用AI的人。</PullQuote>
        <Reveal>
          <p>这句话并不意味着每个人都要变成工具狂热者。真正重要的，不是你会点多少按钮，而是你能不能把AI纳入自己的工作系统。AI像一台放大器：你有审美，它放大审美；你有判断，它放大判断；你有懒惰，它也会放大懒惰；你没有方向，它只会更快地把你带向空洞。</p>
        </Reveal>
        <Reveal>
          <p>乔布斯曾把电脑称为“思想的自行车”。AI也可以被理解为普通人的新自行车。它不能替你决定去哪里，但它能让你走得更远。前提是，你真的知道自己想抵达什么地方。</p>
        </Reveal>
      </ArticleSection>

      <TitlePanel id="four" mark="叁" eyebrow="HUMAN · VALUE" title="人类不会被替代的东西" subtitle="情绪 · 审美 · 信任 · 真实" />

      <ArticleSection id="four-text" eyebrow="CHAPTER 04 · 不可替代之物" title="当效率变得廉价，真实就会变得昂贵。">
        <Reveal>
          <p>AI可以生成一张漂亮图片，但它不知道这张图是否真的适合一个人的故事；AI可以写一段安慰的话，但它不会真正经历深夜的崩溃；AI可以模仿风格，却没有童年、羞耻、遗憾、热爱和命运。</p>
        </Reveal>
        <Reveal>
          <p>未来真正稀缺的，可能不是内容本身，而是内容背后的判断、人格、经验和信任。为什么有些老师不会被替代？因为学生需要的不只是答案，还有鼓励、注视和被理解。为什么好的设计师不会消失？因为客户要的不只是图片，还有选择、取舍和审美责任。为什么优秀的创作者依然重要？因为读者想看见的不是文字排列，而是一个活人如何理解世界。</p>
        </Reveal>
        <PullQuote>人类最后的竞争力，也许不是效率，而是真实。</PullQuote>
        <Reveal>
          <p>当AI让平庸内容无限增加时，人们反而会更珍惜有温度的表达。面对面交流、线下服务、长期关系、个人信用、精神陪伴、审美品位、复杂问题的判断力，都会重新升值。因为这些东西无法仅靠参数堆出来，它们来自人的经历，也服务于人的经历。</p>
        </Reveal>
        <Reveal>
          <p>所以普通人不必把自己训练成机器。恰恰相反，越是AI强大的时代，人越要把自己身上真正人的部分保留下来：好奇、耐心、共情、审美、责任感，以及在复杂处境里做选择的勇气。</p>
        </Reveal>
      </ArticleSection>

      <TitlePanel id="five" mark="肆" eyebrow="ACTION · METHOD" title="普通人该怎么办" subtitle="学习 · 判断 · 表达 · 协作" />

      <ArticleSection id="five-text" eyebrow="CHAPTER 05 · 普通人的答案" title="不要和AI比速度，要和昨天的自己比系统。">
        <Reveal>
          <p>第一，学习一门可以和AI结合的技能。不要只学工具按钮，而要学一个领域的底层逻辑。设计要懂构图和品牌，写作要懂结构和人性，运营要懂用户和转化，管理要懂组织和沟通。没有领域理解，AI生成的东西再快，也只是漂浮的泡沫。</p>
        </Reveal>
        <Reveal>
          <p>
            第二，训练判断力。未来内容会越来越多，答案会越来越多，方案会越来越多。真正稀缺的是判断：哪个方案可行，哪个表达高级，哪个客户真正需要，哪个风险必须避开。
            <Golden>会做的人很多，会判断的人更值钱。</Golden>
          </p>
        </Reveal>
        <Reveal>
          <p>第三，建立自己的表达能力。无论你做什么行业，都要学会清楚地说出自己的想法。能写清楚一份方案，能讲清楚一个产品，能解释清楚一个复杂问题，能让别人相信你，这些能力不会因为AI出现而过时，反而会因为信息过载而更重要。</p>
        </Reveal>
        <Reveal>
          <p>第四，把AI当成长期搭档，而不是一次性玩具。你可以让它帮你拆解目标、训练面试、修改文案、生成方案、复盘项目、学习新知识。真正厉害的人不是偶尔用AI炫技，而是把AI嵌入每天的工作流程，让自己持续变快、变清楚、变稳定。</p>
        </Reveal>
        <PullQuote>AI不会决定你的命运，你如何面对AI，才会。</PullQuote>
      </ArticleSection>

      <TitlePanel id="appendix" mark="∞" eyebrow="APPENDIX" title="金句索引 · 后记" subtitle="写给仍然愿意相信未来的人" />

      <section className="relative px-6 py-28 md:ml-[292px] md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-16">
            <div className="mb-6 flex items-center gap-3 text-[#b99623]">
              <Sparkles size={18} />
              <span className="text-xs tracking-[0.45em]">GOLDEN SENTENCES</span>
            </div>
            <h2 className="font-serif text-4xl text-[#f2ead9] md:text-6xl">把这些话，留给下一次迷茫。</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {quotes.map((q, i) => (
              <Reveal key={q} delay={i * 0.06} className="border border-[#b99623]/18 bg-[#b99623]/[0.035] p-7 text-xl leading-[1.8] text-[#d1aa25] backdrop-blur-sm">
                <span className="mb-4 block text-xs tracking-[0.35em] opacity-50">0{i + 1}</span>
                {q}
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-20 space-y-8 text-lg leading-[2.2] text-[#d8d0bf]/88 md:text-xl">
            <p>这个时代不会因为我们的恐惧而变慢，也不会因为我们的抗拒而停止。但它仍然给普通人留下了一条路：承认变化，学习工具，保留人味，建立判断，持续表达。</p>
            <p>没有人真正被淘汰。被淘汰的，只是那个不再更新的自己。</p>
          </Reveal>
          <div className="mt-24 flex items-center gap-4 text-xs tracking-[0.45em] text-[#b99623]/55">
            <Clock3 size={14} /> END · KEEP LEARNING
          </div>
        </div>
      </section>
    </main>
  );
}
