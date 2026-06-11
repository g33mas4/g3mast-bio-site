import { useEffect, useState } from "react";
import clsx from "clsx";
import background from "../background.png";
import contactElement from "../contact.png";
import element from "../element.png";
import errorElement from "../error.png";
import techElement from "../tex.png";

type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  status: "concept" | "in-progress" | "live";
  links?: Array<{
    label: string;
    href: string;
  }>;
  plans: string[];
};

const projects: Project[] = [
  {
    slug: "highgrief",
    title: "HighGrief",
    description: "Minecraft-сервера с продуманной игровой экономикой, донат-системой и удобной инфраструктурой.",
    stack: ["Minecraft", "Servers", "Community"],
    status: "in-progress",
    plans: [
      "Подготовить страницу сервера с режимами и правилами.",
      "Добавить витрину доната и быстрый переход в магазин.",
      "Собрать блок новостей для обновлений проекта.",
    ],
  },
  {
    slug: "g3vpn",
    title: "g3vpn",
    description: "Прокси и VPN-сервис для стабильного, приватного и быстрого подключения.",
    stack: ["VPN", "Proxy", "Network"],
    status: "in-progress",
    plans: [
      "Оформить тарифы и список доступных локаций.",
      "Добавить личный кабинет для управления подключениями.",
      "Подготовить страницу статуса серверов.",
    ],
  },
  {
    slug: "wavedonate",
    title: "WaveDonate",
    description: "Авто-донат площадка для Minecraft серверов с быстрым запуском магазина и платежей.",
    stack: ["Auto-donate", "Minecraft", "Payments"],
    status: "in-progress",
    plans: [
      "Сделать демонстрацию магазина для Minecraft-сервера.",
      "Добавить описание интеграций и платежных сценариев.",
      "Подготовить панель управления товарами и выплатами.",
    ],
  },
];

const activeProjects: Project[] = [
  {
    slug: "g3mast",
    title: "g3mast.ru",
    description: "Этот bio-сайт разработчика g3mast с проектами, анимациями и темным визуальным стилем.",
    stack: ["React 19", "TypeScript", "Tailwind 4"],
    status: "live",
    links: [{ label: "Открыть сайт", href: "https://g3mast.ru" }],
    plans: [
      "Добавить больше интерактива в bio и раздел проектов.",
      "Расширить страницы проектов скриншотами и ссылками.",
      "Подготовить мобильные улучшения для маленьких экранов.",
    ],
  },
  {
    slug: "zertix",
    title: "zertix.pw",
    description: "Мини-реклама хостинг-провайдера VDS и игровых серверов в Германии и Москве. g3mast выступает администратором проекта.",
    stack: ["Manager", "VDS", "Game Hosting"],
    status: "live",
    links: [{ label: "Открыть сайт", href: "https://zertix.pw" }],
    plans: [
      "Показать локации Германия и Москва.",
      "Коротко рассказать о VDS и игровых серверах.",
      "Оставить блок как рекламное упоминание, а не личный проект.",
    ],
  },
];

const allProjects = [...projects, ...activeProjects];

const statusLabel: Record<Project["status"], string> = {
  concept: "идея",
  "in-progress": "в работе",
  live: "активен",
};

const contacts = [
  {
    label: "Telegram",
    value: "@g3mat",
    href: "https://t.me/g3mat",
    tone: "cyan",
  },
  {
    label: "Discord",
    value: "@g3mast",
    href: "https://discord.com",
    tone: "violet",
  },
  {
    label: "Почта",
    value: "g3mast@bk.ru",
    href: "mailto:g3mast@bk.ru",
    tone: "rose",
  },
];

function ProjectCard({
  project,
  live = false,
  onOpen,
}: {
  project: Project;
  live?: boolean;
  onOpen: (slug: string) => void;
}) {
  return (
    <article
      data-reveal
      className={clsx(
        "group relative min-h-[220px] overflow-hidden rounded-[8px] border p-6 transition duration-300",
        "bg-white/[0.045] shadow-[0_22px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl",
        live
          ? "border-cyan-200/20 hover:border-cyan-200/50"
          : "border-white/10 hover:border-violet-200/40",
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60" />
      <div
        className={clsx(
          "mb-7 inline-flex h-8 items-center rounded-full px-3 text-[11px] font-light uppercase tracking-[0.18em]",
          live ? "bg-cyan-300/10 text-cyan-100" : "bg-violet-300/10 text-violet-100",
        )}
      >
        {statusLabel[project.status]}
      </div>
      <h3 className="font-display text-2xl font-medium leading-tight text-white">
        {project.title}
      </h3>
      <p className="mt-4 max-w-[34ch] text-sm font-light leading-6 text-slate-300">
        {project.description}
      </p>
      <div className="mt-7 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-light text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        className={clsx(
          "mt-7 rounded-full px-4 py-2 text-sm font-medium transition",
          live
            ? "bg-cyan-300/12 text-cyan-100 hover:bg-cyan-300/20"
            : "bg-violet-300/12 text-violet-100 hover:bg-violet-300/20",
        )}
      >
        Подробнее
      </button>
    </article>
  );
}

function CodeTerminal() {
  const code = `main() {
    printf("hello, world");
}`;
  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    let index = 0;
    let timer: number;

    const typeNext = () => {
      if (index <= code.length) {
        setTypedCode(code.slice(0, index));
        index += 1;
        timer = window.setTimeout(typeNext, 52);
        return;
      }

      timer = window.setTimeout(() => {
        index = 0;
        setTypedCode("");
        typeNext();
      }, 1500);
    };

    timer = window.setTimeout(typeNext, 450);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="code-panel mx-auto mt-8 w-full max-w-[430px] rounded-[8px] border border-white/10 bg-black/72 px-6 py-5 text-left shadow-[0_30px_120px_rgba(0,0,0,0.55)] backdrop-blur-md">
      <div className="mb-4 flex gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
      </div>
      <pre className="min-h-[72px] whitespace-pre-wrap font-mono text-[13px] font-bold leading-6 text-white sm:text-sm">
        <code>
          {typedCode}
          <span className="type-cursor" />
        </code>
      </pre>
    </div>
  );
}

function ContactPage({ onBack }: { onBack: () => void }) {
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const copyContact = async (label: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedContact(label);
    window.setTimeout(() => {
      setCopiedContact(null);
    }, 1400);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020308] px-5 py-6 text-white sm:px-8 lg:px-14">
      <img
        src={background}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(56,184,202,0.20),transparent_34%),linear-gradient(180deg,rgba(2,3,8,0.50),#020308_82%)]" />
      <img
        src={contactElement}
        alt=""
        draggable={false}
        className="float-element absolute left-8 top-24 w-[190px] rotate-[-18deg] opacity-65 sm:w-[260px] lg:w-[320px]"
      />
      <img
        src={contactElement}
        alt=""
        draggable={false}
        className="float-element-delayed absolute bottom-16 right-8 w-[210px] rotate-[22deg] opacity-60 sm:w-[290px] lg:w-[360px]"
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
          className="font-display text-xl font-medium text-white"
        >
          g3mast
        </a>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
          className="rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-light text-slate-200 backdrop-blur-xl transition hover:border-cyan-200/40 hover:text-white"
        >
          На главную
        </a>
      </header>

      <section data-reveal className="relative z-10 mx-auto flex min-h-[calc(100vh-120px)] max-w-7xl flex-col justify-center py-16">
        <p className="section-kicker section-kicker-live text-xs font-extrabold uppercase tracking-[0.22em] text-white">
          contact
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.9rem,8vw,6.8rem)] font-medium leading-[0.95] text-white">
          Связь с g3mast
        </h1>
        <p className="mt-7 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg">
          Напиши по проектам, сайтам, Minecraft-серверам, VPN, хостингу или просто
          чтобы обсудить идею.
        </p>

        <div className="reveal-grid mt-12 grid gap-5 md:grid-cols-3">
          {contacts.map((contact) => (
            <article
              data-reveal
              key={contact.label}
              className={clsx(
                "group relative min-h-[210px] overflow-hidden rounded-[8px] border bg-white/[0.045] p-6 backdrop-blur-xl transition duration-300",
                "shadow-[0_22px_80px_rgba(0,0,0,0.34)] hover:-translate-y-1",
                contact.tone === "cyan" && "border-cyan-200/20 hover:border-cyan-200/55",
                contact.tone === "violet" && "border-violet-200/20 hover:border-violet-200/55",
                contact.tone === "rose" && "border-rose-200/20 hover:border-rose-200/55",
              )}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60" />
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-slate-300">
                {contact.label}
              </p>
              <p className="mt-8 font-display text-3xl font-medium text-white">
                {contact.value}
              </p>
              <p className="mt-6 text-sm font-light leading-6 text-slate-400">
                Открыть контакт и написать напрямую.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                <a
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm font-light text-slate-200 transition hover:border-cyan-200/40 hover:text-white"
                >
                  Открыть
                </a>
                <button
                  type="button"
                  onClick={() => void copyContact(contact.label, contact.value)}
                  className="rounded-full bg-[#38b8ca] px-4 py-2 text-sm font-medium text-[#021218] transition hover:bg-[#4fc7d7]"
                >
                  {copiedContact === contact.label ? "Скопировано" : "Скопировать"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProjectPage({ project, onBack }: { project: Project; onBack: () => void }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020308] px-5 py-6 text-white sm:px-8 lg:px-14">
      <img
        src={background}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_30%,rgba(124,88,255,0.18),transparent_34%),linear-gradient(180deg,rgba(2,3,8,0.58),#020308_78%)]" />
      <img
        src={element}
        alt=""
        draggable={false}
        className="float-element absolute -left-4 top-28 w-[190px] rotate-[-18deg] opacity-55 sm:w-[250px] lg:left-8 lg:w-[310px]"
      />
      <img
        src={element}
        alt=""
        draggable={false}
        className="float-element-delayed absolute bottom-20 right-4 w-[210px] rotate-[22deg] opacity-50 sm:right-10 sm:w-[300px]"
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
          className="font-display text-xl font-medium text-white"
        >
          g3mast
        </a>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
          className="rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-light text-slate-200 backdrop-blur-xl transition hover:border-cyan-200/40 hover:text-white"
        >
          На главную
        </a>
      </header>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-120px)] max-w-7xl items-center gap-10 py-16 lg:grid-cols-[1fr_0.9fr]">
        <div data-reveal>
          <p className="section-kicker section-kicker-portfolio text-xs font-extrabold uppercase tracking-[0.22em] text-white">
            project
          </p>
          <h1 className="mt-5 font-display text-[clamp(3rem,8vw,6.7rem)] font-medium leading-[0.95] text-white">
            {project.title}
          </h1>
          <p className="mt-7 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg">
            {project.description}
          </p>

          {project.slug === "zertix" && (
            <div className="mt-6 inline-flex rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-2 text-xs font-light uppercase tracking-[0.16em] text-cyan-100">
              мини-реклама / g3mast администратор
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-xs font-light text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {project.links?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#38b8ca] px-5 py-3 text-sm font-medium text-[#021218] transition hover:bg-[#4fc7d7]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                window.history.pushState(null, "", "/contact");
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              className="rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-light text-slate-200 transition hover:border-cyan-200/40 hover:text-white"
            >
              Обсудить проект
            </a>
          </div>
        </div>

        <aside data-reveal className="relative overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.045] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.38)] backdrop-blur-xl">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60" />
          <div className="project-preview grid min-h-[260px] place-items-center rounded-[8px] border border-white/10 bg-black/35">
            <div className="text-center">
              <p className="font-display text-4xl font-medium text-white">{project.title}</p>
              <p className="mt-3 text-xs font-light uppercase tracking-[0.2em] text-cyan-100">
                {statusLabel[project.status]}
              </p>
            </div>
          </div>

          <div className="mt-7">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-slate-300">
              Планы
            </p>
            <div className="mt-5 grid gap-3">
              {project.plans.map((plan) => (
                <div
                  key={plan}
                  className="rounded-[8px] border border-white/10 bg-black/20 px-4 py-3 text-sm font-light leading-6 text-slate-300"
                >
                  {plan}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

function NotFoundPage({ onBack }: { onBack: () => void }) {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#020308] px-5 py-4 text-white sm:px-8 lg:px-14">
      <img
        src={background}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_46%,rgba(255,114,37,0.20),transparent_34%),linear-gradient(180deg,rgba(2,3,8,0.62),#020308_78%)]" />
      <img
        src={errorElement}
        alt=""
        draggable={false}
        className="float-element absolute -right-28 bottom-[-18%] w-[420px] rotate-[8deg] opacity-70 sm:w-[560px] lg:right-4 lg:w-[720px]"
      />
      <img
        src={errorElement}
        alt=""
        draggable={false}
        className="absolute left-[-120px] top-16 hidden w-[300px] rotate-[-18deg] opacity-25 blur-[2px] lg:block"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
          className="font-display text-xl font-medium text-white"
        >
          g3mast
        </a>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
          className="rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-light text-slate-200 backdrop-blur-xl transition hover:border-orange-200/40 hover:text-white"
        >
          На главную
        </a>
      </header>

      <section data-reveal className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center py-10 text-center">
        <p className="section-kicker section-kicker-error text-xs font-extrabold uppercase tracking-[0.22em] text-white">
          error
        </p>
        <h1 className="mt-5 font-display text-[clamp(5rem,18vw,13rem)] font-medium leading-[0.82] text-white">
          404
        </h1>
        <p className="mt-7 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg">
          Такой страницы нет или ссылка устарела. Можно вернуться на главную и
          продолжить смотреть проекты g3mast.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onBack();
            }}
            className="rounded-full bg-[#d8652a] px-5 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgba(216,101,42,0.18)] transition hover:bg-[#ee7a38]"
          >
            Вернуться на главную
          </a>
          <a
            href="/contact"
            onClick={(event) => {
              event.preventDefault();
              window.history.pushState(null, "", "/contact");
              window.dispatchEvent(new PopStateEvent("popstate"));
            }}
            className="rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-light text-slate-200 transition hover:border-orange-200/40 hover:text-white"
          >
            Написать g3mast
          </a>
        </div>
      </section>
    </main>
  );
}

function MaintenancePage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#020308] px-5 py-6 text-white sm:px-8 lg:px-14">
      <img
        src={background}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_46%_36%,rgba(56,184,202,0.20),transparent_34%),radial-gradient(circle_at_72%_74%,rgba(124,58,237,0.12),transparent_30%),linear-gradient(180deg,rgba(2,3,8,0.28),#020308_82%)]" />

      <img
        src={techElement}
        alt=""
        draggable={false}
        className="float-element absolute -left-24 bottom-20 w-[190px] rotate-[-18deg] opacity-35 sm:w-[260px] lg:w-[320px]"
      />
      <img
        src={techElement}
        alt=""
        draggable={false}
        className="float-element-delayed absolute -bottom-24 right-[-96px] w-[230px] rotate-[22deg] opacity-42 sm:w-[300px] lg:w-[380px]"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-7xl flex-col">
        <header className="flex items-center justify-between">
          <p className="font-display text-xl font-medium text-white">g3mast</p>
          <div className="rounded-full border border-cyan-200/15 bg-cyan-200/10 px-4 py-2 text-xs font-light uppercase tracking-[0.18em] text-cyan-100">
            maintenance
          </div>
        </header>

        <section data-reveal className="flex flex-1 items-center py-14">
          <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center xl:grid-cols-[minmax(0,1fr)_460px]">
            <div className="max-w-4xl">
              <p className="section-kicker section-kicker-maintenance text-xs font-extrabold uppercase tracking-[0.22em] text-white">
                tech work
              </p>
              <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.8rem,6.4vw,6.1rem)] font-medium leading-[0.98] text-white">
                Сайт на технических работах
              </h1>
              <p className="mt-7 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg">
                g3mast обновляет страницу, проекты и визуальные детали. Скоро сайт
                вернется в более аккуратном виде.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="https://t.me/g3mat"
                  className="rounded-full bg-[#38b8ca] px-5 py-3 text-sm font-medium text-[#021218] shadow-[0_0_24px_rgba(56,184,202,0.18)] transition hover:bg-[#4fc7d7]"
                >
                  Telegram
                </a>
                <a
                  href="mailto:g3mast@bk.ru"
                  className="rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-light text-slate-200 transition hover:border-cyan-200/40 hover:text-white"
                >
                  Почта
                </a>
              </div>
            </div>

            <div className="relative w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#090d16]/75 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
              <div className="grid gap-3">
                {[
                  ["01", "обновляем UI"],
                  ["02", "проверяем адаптив"],
                  ["03", "готовим релиз"],
                ].map(([step, label]) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-[8px] border border-white/10 bg-black/25 p-4"
                  >
                    <p className="w-14 shrink-0 font-display text-3xl font-medium text-white">{step}</p>
                    <p className="text-xs font-light uppercase tracking-[0.15em] text-slate-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 h-2 overflow-hidden rounded-full border border-white/10 bg-black/45">
                <div className="maintenance-progress h-full rounded-full" />
              </div>
              <p className="mt-5 text-sm font-light leading-6 text-slate-400">
                Пока страница закрыта, связь остается доступной через Telegram и почту.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const protectImageAction = (event: MouseEvent | DragEvent) => {
      if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
      }
    };

    const preventSourceShortcuts = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const isModifier = event.ctrlKey || event.metaKey;
      const isDevtoolsShortcut =
        event.key === "F12" ||
        (isModifier && event.shiftKey && ["i", "j", "c"].includes(key));

      if ((isModifier && ["s", "u"].includes(key)) || isDevtoolsShortcut) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", protectImageAction);
    document.addEventListener("dragstart", protectImageAction);
    document.addEventListener("keydown", preventSourceShortcuts);

    return () => {
      document.removeEventListener("contextmenu", protectImageAction);
      document.removeEventListener("dragstart", protectImageAction);
      document.removeEventListener("keydown", preventSourceShortcuts);
    };
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(window.location.pathname);
    };

    window.addEventListener("popstate", syncRoute);

    return () => {
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  useEffect(() => {
    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 90);
    };

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrolledState);
    };
  }, []);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (revealElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [route]);

  const openContactPage = () => {
    window.history.pushState(null, "", "/contact");
    setRoute("/contact");
    window.scrollTo({ top: 0 });
  };

  const openHomePage = () => {
    window.history.pushState(null, "", "/");
    setRoute("/");
    window.scrollTo({ top: 0 });
  };

  const openProjectPage = (slug: string) => {
    window.history.pushState(null, "", `/projects/${slug}`);
    setRoute(`/projects/${slug}`);
    window.scrollTo({ top: 0 });
  };

  if (import.meta.env.VITE_MAINTENANCE === "true") {
    return <MaintenancePage />;
  }

  if (route === "/contact") {
    return <ContactPage onBack={openHomePage} />;
  }

  if (route.startsWith("/projects/")) {
    const projectSlug = route.split("/").filter(Boolean)[1];
    const project = allProjects.find((item) => item.slug === projectSlug);

    if (project) {
      return <ProjectPage project={project} onBack={openHomePage} />;
    }

    return <NotFoundPage onBack={openHomePage} />;
  }

  if (route !== "/") {
    return <NotFoundPage onBack={openHomePage} />;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#020308] text-white">
        <section
          id="главная"
          className="hero-shell relative mx-auto min-h-[690px] max-w-[1440px] overflow-hidden rounded-b-[42px] px-5 pt-6 sm:px-8 lg:px-14"
        >
        <img
          src={background}
          alt=""
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(81,165,255,0.20),transparent_32%),linear-gradient(180deg,rgba(0,0,0,0.42),rgba(2,3,8,0.05)_52%,rgba(2,3,8,0.32))]" />

        <img
          src={element}
          alt=""
          draggable={false}
          className="float-element absolute left-12 top-24 w-[170px] rotate-[-18deg] opacity-85 blur-[0.2px] sm:left-14 sm:w-[220px] lg:left-16 lg:w-[280px]"
        />
        <img
          src={element}
          alt=""
          draggable={false}
          className="float-element-delayed absolute bottom-24 right-12 w-[180px] rotate-[22deg] opacity-80 sm:right-14 sm:w-[260px] lg:right-16 lg:w-[320px]"
        />
        <img
          src={element}
          alt=""
          draggable={false}
          className="absolute right-[14%] top-24 hidden w-24 rotate-12 opacity-35 blur-[3px] md:block"
        />

        <header className="site-header flex items-center justify-between">
          <a
            href="#главная"
            className="brand-mark font-display text-xl font-medium tracking-normal text-white"
            aria-label={isScrolled ? "g3" : "g3mast"}
          >
            <span className="brand-text" key={isScrolled ? "short" : "full"}>
              {isScrolled ? "g3" : "g3mast"}
            </span>
          </a>
          <nav className="hidden rounded-full border border-white/10 bg-white/[0.055] px-2 py-2 text-sm font-light text-slate-200 backdrop-blur-xl md:flex">
            {["Главная", "Проекты", "Активные"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                openContactPage();
              }}
              className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
            >
              Контакты
            </a>
          </nav>
          <a
            href="/contact"
            onClick={(event) => {
              event.preventDefault();
              openContactPage();
            }}
            className="inline-flex min-w-[128px] items-center justify-center rounded-full bg-[#38b8ca] px-5 py-3 text-sm font-extrabold text-[#021218] shadow-[0_0_20px_rgba(56,184,202,0.16)] transition hover:bg-[#4fc7d7]"
          >
            Связаться
          </a>
        </header>

        <div className="relative z-10 mx-auto flex min-h-[600px] max-w-4xl flex-col items-center justify-center pb-10 pt-28 text-center">
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.24em] text-cyan-200/90">
            developer bio
          </p>
          <h1 className="nickname-reveal font-display text-[clamp(3.8rem,13vw,8.8rem)] font-medium leading-[0.9] tracking-normal text-white">
            g3mast
          </h1>
          <p className="mt-7 max-w-2xl text-base font-light leading-7 text-slate-300 sm:text-lg">
            Frontend-разработчик, который собирает быстрые, темные и выразительные
            интерфейсы на React, TypeScript и современном UI-стеке.
          </p>
          <CodeTerminal />
        </div>
      </section>

      <section id="проекты" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-14">
        <div data-reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker section-kicker-portfolio text-xs font-extrabold uppercase tracking-[0.22em] text-white">
              portfolio
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-white sm:text-5xl">
              Мои проекты
            </h2>
          </div>
          <p className="max-w-xl text-sm font-light leading-6 text-slate-400">
            Черновики, идеи и рабочие направления, которые показывают стиль разработки:
            чистый UI, понятная архитектура и внимание к деталям.
          </p>
        </div>
        <div className="reveal-grid grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} onOpen={openProjectPage} />
          ))}
        </div>
      </section>

      <section id="активные" className="mx-auto max-w-7xl px-5 pb-28 sm:px-8 lg:px-14">
        <div data-reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker section-kicker-live text-xs font-extrabold uppercase tracking-[0.22em] text-white">
              live work
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-white sm:text-5xl">
              Действующие проекты
            </h2>
          </div>
          <p className="max-w-xl text-sm font-light leading-6 text-slate-400">
            Активные направления, которые можно развивать, наполнять ссылками и
            подключать к реальным данным без перестройки страницы.
          </p>
        </div>
        <div className="reveal-grid grid gap-5 md:grid-cols-3">
          {activeProjects.map((project) => (
            <ProjectCard key={project.title} project={project} live onOpen={openProjectPage} />
          ))}
        </div>
      </section>

      <footer
        data-reveal
        id="контакты"
        className="relative overflow-hidden border-t border-white/10 bg-[#03050b] px-5 py-12 sm:px-8 lg:px-14"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
        <div className="absolute left-1/2 top-0 h-40 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-300/5 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
            <div>
              <p className="font-display text-3xl font-medium text-white">g3mast</p>
              <p className="mt-4 max-w-md text-sm font-light leading-6 text-slate-400">
                Developer bio, проекты, контакты и действующие направления в одном
                темном интерфейсе.
              </p>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-cyan-100">
                Навигация
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm font-light text-slate-300">
                <a className="transition hover:text-white" href="#главная">
                  Главная
                </a>
                <a className="transition hover:text-white" href="#проекты">
                  Проекты
                </a>
                <a className="transition hover:text-white" href="#активные">
                  Активные
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-violet-100">
                Контакты
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm font-light text-slate-300">
                <a className="transition hover:text-white" href="https://t.me/g3mat">
                  Telegram @g3mat
                </a>
                <span>Discord @g3mast</span>
                <a className="transition hover:text-white" href="mailto:g3mast@bk.ru">
                  g3mast@bk.ru
                </a>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-4 text-xs font-light text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2025-2026 g3mast. Все права защищены.</p>
            <a
              className="w-fit rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-200/40 hover:text-white"
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                openContactPage();
              }}
            >
              Связаться
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
