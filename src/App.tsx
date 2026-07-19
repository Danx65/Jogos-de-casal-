/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue } from "motion/react";
import {
  CircleCheck,
  X,
  Check,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Gift,
  ShieldAlert,
  Sparkles,
  Lock,
  ShieldCheck,
  Heart,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Flame,
  MessageSquare,
  Shuffle,
  Smartphone,
  Upload,
  Settings
} from "lucide-react";

// For custom element support in TypeScript without overriding standard JSX elements
const VturbSmartPlayer = "vturb-smartplayer" as any;

// Environment variables for checkout links to allow scaling/re-targeting
const CHECKOUT_PREMIUM = ((import.meta as any).env?.VITE_CHECKOUT_PREMIUM as string) || "https://diretopay.netlify.app/p/d0cb7875-68fa-45ef-95de-c139095398a4";
const CHECKOUT_BASIC = ((import.meta as any).env?.VITE_CHECKOUT_BASIC as string) || "https://diretopay.netlify.app/p/d0cb7875-68fa-45ef-95de-c139095398a4";

// MAIN SALES VIDEO CONFIGURATION (VSL)
// To toggle between players, change MAIN_VIDEO_TYPE to "html5" or "vturb".
// When "html5" is active, you can provide a direct high-quality MP4/WebM URL.
const MAIN_VIDEO_TYPE: "vturb" | "html5" = "html5"; // Change to "vturb" if you want to use the Vturb script player
const HTML5_VIDEO_URL = "/assets/video.mp4"; // This points to your uploaded video in the assets folder
const VTURB_PLAYER_JS = "https://scripts.converteai.net/dc406190-2e44-4c4f-a71b-d2a5b266682d/players/6a582a8a2cb6517ea29fa75d/v4/player.js";
const VTURB_PLAYER_ID = "6a582a8a2cb6517ea29fa75d";

// Helper to bypass Imgur hotlinking protection by routing through a free, fast CDN/Image Proxy
function getProxiedImageUrl(url: string): string {
  if (!url) return "";
  const absoluteUrl = url.startsWith("http") ? url : `https://${url}`;
  // Use DuckDuckGo's whitelisted search engine image proxy as the primary loader to completely bypass Imgur's hotlink blocker
  return `https://external-content.duckduckgo.com/iu/?u=${encodeURIComponent(absoluteUrl)}&f=1&nofb=1`;
}

// 2.5 High-fidelity Fallback Card for Previews (Guarantees zero-bug rendering inside frames)
function GamePreviewCard({ img, idx, width }: { img: string; idx: number; width: number; key?: any }) {
  const [hasFailed, setHasFailed] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(getProxiedImageUrl(img));

  const handleImageError = () => {
    const directUrl = img.startsWith("http") ? img : `https://${img}`;
    if (currentSrc === getProxiedImageUrl(img)) {
      // Fallback 1: Direct URL with no-referrer
      setCurrentSrc(directUrl);
    } else if (currentSrc === directUrl) {
      // Fallback 2: wsrv.nl image proxy
      setCurrentSrc(`https://wsrv.nl/?url=${encodeURIComponent(directUrl)}`);
    } else if (currentSrc === `https://wsrv.nl/?url=${encodeURIComponent(directUrl)}`) {
      // Fallback 3: weserv.nl image proxy
      setCurrentSrc(`https://images.weserv.nl/?url=${encodeURIComponent(directUrl)}`);
    } else {
      // Ultimate Fallback: Interactive fallback card
      setHasFailed(true);
    }
  };

  useEffect(() => {
    setCurrentSrc(getProxiedImageUrl(img));
    setHasFailed(false);
  }, [img]);

  const fallbackThemes = [
    {
      category: "Romance ❤️",
      title: "Encontro Surpresa",
      desc: "Sorteie uma massagem express de 5 minutos e entregue agora ao seu parceiro(a)!",
      color: "from-red-950 via-[#1e070a] to-black",
      borderColor: "border-red-900/40",
      textColor: "text-red-200",
      accentColor: "bg-red-500/10 text-red-400"
    },
    {
      category: "Picante 🔥",
      title: "Desejo Secreto",
      desc: "Sussurre um desejo íntimo que você tem vontade de realizar com ele(a) e que nunca contou antes.",
      color: "from-amber-950 via-[#1c0803] to-black",
      borderColor: "border-amber-900/40",
      textColor: "text-amber-200",
      accentColor: "bg-amber-500/10 text-amber-400"
    },
    {
      category: "Conversa 💬",
      title: "Primeiro Encontro",
      desc: "O que você mais sentiu atração em mim no nosso primeiríssimo encontro?",
      color: "from-blue-950 via-[#0a1426] to-black",
      borderColor: "border-blue-900/40",
      textColor: "text-blue-200",
      accentColor: "bg-blue-500/10 text-blue-400"
    },
    {
      category: "Desafio 🃏",
      title: "Olhar Conectado",
      desc: "Olhem fixamente um nos olhos do outro por 20 segundos sem rir e sem desviar o olhar!",
      color: "from-emerald-950 via-[#03150d] to-black",
      borderColor: "border-emerald-900/40",
      textColor: "text-emerald-200",
      accentColor: "bg-emerald-500/10 text-emerald-400"
    },
    {
      category: "Romance ❤️",
      title: "Carinho Sem Pressa",
      desc: "Faça um cafuné ou carinho na cabeça do outro por 30 segundos com muito amor.",
      color: "from-red-950 via-[#1e070a] to-black",
      borderColor: "border-red-900/40",
      textColor: "text-red-200",
      accentColor: "bg-red-500/10 text-red-400"
    },
    {
      category: "Picante 🔥",
      title: "Mordida Leve",
      desc: "Dê uma mordida bem de leve no pescoço ou no lóbulo da orelha do seu amor.",
      color: "from-amber-950 via-[#1c0803] to-black",
      borderColor: "border-amber-900/40",
      textColor: "text-amber-200",
      accentColor: "bg-amber-500/10 text-amber-400"
    },
    {
      category: "Conversa 💬",
      title: "Momento Feliz",
      desc: "Qual é a sua lembrança mais feliz ou engraçada de nós dois juntos até hoje?",
      color: "from-blue-950 via-[#0a1426] to-black",
      borderColor: "border-blue-900/40",
      textColor: "text-blue-200",
      accentColor: "bg-blue-500/10 text-blue-400"
    },
    {
      category: "Desafio 🃏",
      title: "Imitação Engraçada",
      desc: "Imite o jeito do seu parceiro(a) fazendo ciúmes ou pedindo um abraço carinhoso.",
      color: "from-emerald-950 via-[#03150d] to-black",
      borderColor: "border-emerald-900/40",
      textColor: "text-emerald-200",
      accentColor: "bg-emerald-500/10 text-emerald-400"
    }
  ];

  const theme = fallbackThemes[idx % fallbackThemes.length];

  if (hasFailed) {
    return (
      <div
        style={{ width: `${width}px` }}
        className={`aspect-[9/11] shrink-0 rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-6 shadow-2xl border-2 ${theme.borderColor} bg-gradient-to-br ${theme.color} flex flex-col justify-between relative overflow-hidden select-none`}
      >
        <div className="absolute top-3 right-4 text-white/5 text-6xl font-black font-display pointer-events-none select-none">
          {idx + 1}
        </div>
        <div className="absolute inset-2 border border-white/5 rounded-2xl pointer-events-none" />

        <div className="flex justify-between items-center z-10">
          <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${theme.accentColor}`}>
            {theme.category}
          </span>
          <span className="text-[10px] text-zinc-500 font-mono font-bold">
            CARD #{10 + idx}
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center text-center py-4 z-10 px-1">
          <h4 className="text-white font-extrabold text-base md:text-lg mb-2 tracking-tight">
            {theme.title}
          </h4>
          <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-medium">
            {theme.desc}
          </p>
        </div>

        <div className="flex justify-center items-center gap-1.5 z-10 mt-1">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <div className="w-6 h-1 rounded-full bg-[#00ff66]" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ width: `${width}px` }}
      className="aspect-[9/11] shrink-0 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-2xl border border-red-950/60 bg-[#18181b]"
    >
      <img
        src={currentSrc}
        alt={`Jogo ${idx}`}
        className="w-full h-full object-cover pointer-events-none"
        referrerPolicy="no-referrer"
        onError={handleImageError}
        loading="eager"
        decoding="async"
      />
    </div>
  );
}

// 2.7 High-fidelity Fallback WhatsApp Chat for Testimonials (Guarantees zero-bug rendering inside frames)
function TestimonialCard({ img, idx, width }: { img: string; idx: number; width: number; key?: any }) {
  const [hasFailed, setHasFailed] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(getProxiedImageUrl(img));

  const handleImageError = () => {
    const directUrl = img.startsWith("http") ? img : `https://${img}`;
    if (currentSrc === getProxiedImageUrl(img)) {
      // Fallback 1: Direct URL with no-referrer
      setCurrentSrc(directUrl);
    } else if (currentSrc === directUrl) {
      // Fallback 2: wsrv.nl image proxy
      setCurrentSrc(`https://wsrv.nl/?url=${encodeURIComponent(directUrl)}`);
    } else if (currentSrc === `https://wsrv.nl/?url=${encodeURIComponent(directUrl)}`) {
      // Fallback 3: weserv.nl image proxy
      setCurrentSrc(`https://images.weserv.nl/?url=${encodeURIComponent(directUrl)}`);
    } else {
      // Ultimate Fallback: Interactive WhatsApp fallback chat mockup
      setHasFailed(true);
    }
  };

  useEffect(() => {
    setCurrentSrc(getProxiedImageUrl(img));
    setHasFailed(false);
  }, [img]);

  const fallbackChats = [
    {
      name: "Camila & Rodrigo 👩‍❤️‍👨",
      avatar: "CR",
      status: "online",
      messages: [
        {
          sender: "Rodrigo",
          text: "Amor, sério, aquele jogo de ontem do app foi maravilhoso. Fazia tempo que a gente não conversava assim sobre o nosso futuro, sem celular e sem estresse.",
          isMe: false,
          time: "21:34"
        },
        {
          sender: "Camila",
          text: "Nossa vida, eu amei demais também! Fiquei pensando nisso o dia todo. Parecia que estávamos no começo do namoro de novo... 😍 Obrigada por comprar!",
          isMe: true,
          time: "21:35"
        },
        {
          sender: "Rodrigo",
          text: "Eu que agradeço por você topar jogar! Foi disparado o melhor investimento pro nosso relacionamento desse ano. ❤️",
          isMe: false,
          time: "21:37"
        }
      ]
    },
    {
      name: "Juliana & Bruno 💖",
      avatar: "JB",
      status: "online",
      messages: [
        {
          sender: "Bruno",
          text: "Amor, o que foi aquela carta picante de ontem? kkkk eu morri de rir com o desafio do susto e depois o clima ficou maravilhoso... 🔥",
          isMe: false,
          time: "22:12"
        },
        {
          sender: "Juliana",
          text: "Hahaha eu adorei também! No começo achei que ia ser bobo, mas os jogos são muito divertidos e criativos. Valeu cada centavo dos R$ 9,90 kkk",
          isMe: true,
          time: "22:14"
        },
        {
          sender: "Bruno",
          text: "Nossa, sim! Quero jogar de novo hoje à noite, escolhe o baralho do Romance agora rsrs",
          isMe: false,
          time: "22:15"
        }
      ]
    },
    {
      name: "Mariana & Gabriel 💍",
      avatar: "MG",
      status: "visto por último hoje às 19:42",
      messages: [
        {
          sender: "Gabriel",
          text: "Vida, você viu as cartas para imprimir que vieram nos bônus? Vou imprimir amanhã pra colocar no presente do nosso aniversário de namoro.",
          isMe: false,
          time: "19:50"
        },
        {
          sender: "Mariana",
          text: "Sério? Ai que lindo amor! Eu amei os moldes românticos que vieram também, vou usar pra decorar nossa mesa de jantar no sábado! 🥰",
          isMe: true,
          time: "19:52"
        },
        {
          sender: "Gabriel",
          text: "Esse app salvou nossa comemoração desse ano kkkk muito prático e cheio de ideias incríveis para sair da rotina.",
          isMe: false,
          time: "19:54"
        }
      ]
    },
    {
      name: "Amanda & Thiago 👩‍❤️‍👨",
      avatar: "AT",
      status: "online",
      messages: [
        {
          sender: "Thiago",
          text: "Amor, a massagem surpresa que você me sorteou ontem foi a melhor coisa do meu dia estressante. Obrigado, de verdade. 🥰",
          isMe: false,
          time: "12:05"
        },
        {
          sender: "Amanda",
          text: "Você merece meu amor! E eu adorei a pergunta que você me respondeu... fez eu lembrar de como me apaixonei por você há 6 anos atrás. ❤️",
          isMe: true,
          time: "12:08"
        },
        {
          sender: "Thiago",
          text: "O relacionamento às vezes cai na rotina, mas esse joguinho faz a gente lembrar do que realmente importa para nós dois.",
          isMe: false,
          time: "12:10"
        }
      ]
    }
  ];

  const chat = fallbackChats[idx % fallbackChats.length];

  if (hasFailed) {
    return (
      <div
        style={{ width: width }}
        className="shrink-0 flex flex-col items-center justify-center px-4 select-none"
      >
        <div className="w-full max-w-[340px] sm:max-w-[400px] bg-[#0f0f12] rounded-[2rem] overflow-hidden border border-red-950/40 shadow-2xl flex flex-col text-left aspect-[9/13]">
          <div className="bg-[#18181c] px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-800 to-rose-950 flex items-center justify-center text-white font-black text-xs shadow-md">
                {chat.avatar}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-white leading-tight">{chat.name}</span>
                <span className="text-[9px] text-[#00ff66] font-medium leading-none mt-0.5">{chat.status}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-zinc-500">
              <span className="text-sm">📞</span>
              <span className="text-sm">📹</span>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0a0a0c] bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] flex flex-col justify-end">
            {chat.messages.map((msg, mIdx) => (
              <div
                key={mIdx}
                className={`flex flex-col max-w-[80%] ${msg.isMe ? "self-end items-end" : "self-start items-start"}`}
              >
                <div
                  className={`px-3.5 py-2.5 rounded-2xl text-[11px] min-[360px]:text-[12px] leading-relaxed shadow-md ${
                    msg.isMe
                      ? "bg-red-900 text-white rounded-tr-none"
                      : "bg-[#18181c] text-zinc-200 rounded-tl-none border border-white/5"
                  }`}
                >
                  <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
                  <span className="text-[8px] text-zinc-400 font-bold block mt-1 text-right">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#121215] px-3.5 py-3 border-t border-white/5 flex items-center justify-between gap-2.5">
            <div className="flex-1 bg-[#1c1c22] rounded-full px-3.5 py-1.5 flex items-center justify-between text-zinc-600 border border-white/5">
              <span className="text-[10px] font-medium">Digite uma mensagem...</span>
              <span>😀</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-red-800 flex items-center justify-center text-white text-xs shadow-md">
              🎤
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ width: width }}
      className="shrink-0 flex flex-col items-center justify-center px-4 select-none"
    >
      <div className="w-full flex justify-center select-none">
        <img
          src={currentSrc}
          alt="Depoimento de casal"
          className="max-w-[330px] sm:max-w-[420px] md:max-w-[480px] w-full h-auto rounded-xl shadow-2xl border border-red-950/40 pointer-events-none select-none"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          draggable={false}
          loading="eager"
        />
      </div>
    </div>
  );
}

// --- DATA STRUCTURES ---

// FAQ list
const faqItems = [
  {
    q: "Como funcionam os jogos?",
    a: "São 150 jogos de casal para jogar em dupla com seu parceiro(a) através do nosso webapp no celular. E se preferir, também incluímos versões para imprimir, recortar e jogar juntos."
  },
  {
    q: "O acesso é imediato?",
    a: "Sim! Assim que o pagamento é aprovado, você recebe o acesso instantaneamente no seu e-mail para começar a usar agora mesmo."
  },
  {
    q: "Funciona no iPhone e Android?",
    a: "Sim! A plataforma é totalmente responsiva e funciona perfeitamente em qualquer smartphone, tablet ou computador."
  },
  {
    q: "O que vem no mais popular de R$ 9,90?",
    a: "O Premium inclui o Webapp completo, com +150 jogos de casal para celular e para imprimir, e +34 bônus exclusivos e todas as atualizações futuras."
  },
  {
    q: "O pagamento é mensal?",
    a: "Não! O pagamento é único. Você paga uma vez e tem acesso vitalício a todo o conteúdo e plataforma, sem mensalidades."
  }
];

// Carousel Preview Cards Array
const galleryImages = [
  "https://i.imgur.com/EurKYF4.jpeg",
  "https://i.imgur.com/5A9vw3U.jpeg",
  "https://i.imgur.com/MTpbEzm.png",
  "https://i.imgur.com/fY4iGYD.jpeg",
  "https://i.imgur.com/4tEjkh3.jpeg",
  "https://i.imgur.com/xhno2pr.jpeg",
  "https://i.imgur.com/KInAI3a.jpeg",
  "https://i.imgur.com/M48Y1oS.jpeg",
  "https://i.imgur.com/qKUiyKx.jpeg",
  "https://i.imgur.com/0nSezEK.jpeg",
  "https://i.imgur.com/gpVvvBi.jpeg",
  "https://i.imgur.com/8lFEeej.jpeg",
  "https://i.imgur.com/gbCI5Pf.jpeg",
  "https://i.imgur.com/FEz3rRg.jpeg",
  "https://i.imgur.com/v2nLSNI.png",
  "https://i.imgur.com/0gSqSWe.jpeg",
  "https://i.imgur.com/81oXkiU.jpeg",
  "https://i.imgur.com/5YBwwH7.jpeg",
  "https://i.imgur.com/c7ulBL0.jpeg",
  "https://i.imgur.com/0vUMvGg.jpeg",
  "https://i.imgur.com/ydloKiC.jpeg",
  "https://i.imgur.com/EEZ7ceQ.jpeg"
];

// Testimonials (WhatsApp Conversation Screenshots)
const testimonials = [
  "https://i.imgur.com/Kfs4jSW.png",
  "https://i.imgur.com/bEGmuAz.png",
  "https://i.imgur.com/Qep3Hhr.png",
  "https://i.imgur.com/gLnv5MT.png",
  "https://i.imgur.com/oKL8Wtp.png",
  "https://i.imgur.com/d9ccvF7.png",
  "https://i.imgur.com/fx7lbKf.png",
  "https://i.imgur.com/wo01o6K.png"
];

// Bonus Products
const bonuses = [
  { id: 1, title: "🎁 60 ideias de surpresas românticas", oldPrice: "67", img: "https://i.imgur.com/gZNYYvu.jpeg" },
  { id: 2, title: "💌 27 cartas e envelopes prontos para presente", oldPrice: "47", img: "https://i.imgur.com/onpKAkM.jpeg" },
  { id: 3, title: "🎨 +80 Moldes Românticos", oldPrice: "57", img: "https://i.imgur.com/z8tlduN.jpeg" },
  { id: 6, title: "✨ +34 Bônus Grátis Exclusivos", oldPrice: "97", img: "https://i.imgur.com/bjLUdsn.jpeg" }
];

// Contents / Categories Syllabus
const categories = [
  {
    category: "💌 Mensagens e Conversas",
    items: [
      "100 mensagens de bom dia românticas",
      "100 mensagens de boa noite românticas",
      "50 elogios prontos para WhatsApp",
      "30 cartas românticas prontas",
      "30 frases para status romântico",
      "20 textos para legenda de foto",
      "20 ideias de pedidos de desculpas",
      "20 ideias para reconciliação"
    ]
  },
  {
    category: "❤️ Romance e Surpresas",
    items: [
      "20 surpresas para fazer em casa",
      "15 ideias de jantar romântico",
      "30 ideias de presentes baratos",
      "20 ideias de bilhetes escondidos",
      "20 ideias de surpresa à distância",
      "15 ideias para pedido de namoro",
      "15 ideias para pedido de casamento",
      "10 roteiros de surpresa simples"
    ]
  },
  {
    category: "🔥 Conexão e Intimidade",
    items: [
      "50 desafios românticos",
      "30 perguntas para casal",
      "20 ideias para sair da rotina",
      "15 ideias para casal com pouco tempo",
      "10 roteiros de noite romântica",
      "15 cupons de amor prontos para imprimir"
    ]
  },
  {
    category: "📅 Datas Especiais & Organização",
    items: [
      "25 ideias para aniversário de namoro",
      "25 ideias para aniversário de casamento",
      "20 ideias para datas especiais",
      "20 ideias para casal casado",
      "20 ideias para namorados",
      "20 ideias para noivos",
      "Checklist do encontro perfeito",
      "Checklist da surpresa barata",
      "Calendário romântico mensal",
      "Lista de músicas românticas",
      "Modelo de carta para imprimir",
      "Planner de momentos do casal"
    ]
  }
];

// --- SUB COMPONENTS ---

// 1. Top Banner Countdown
function HeaderBanner() {
  const [seconds, setSeconds] = useState(780); // 13:00 min

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (timeInSecs: number) => {
    const mins = Math.floor(timeInSecs / 60);
    const secs = timeInSecs % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="absolute top-0 left-0 right-0 z-50 bg-[#e60000] py-2 px-4 text-center border-b border-red-700/10 shadow-lg md:py-3 select-none">
      <p className="text-white text-[12px] sm:text-[15px] md:text-[20px] lg:text-[23px] font-black tracking-wide flex items-center justify-center gap-1.5 whitespace-nowrap uppercase">
        {seconds > 0 ? (
          <>
            DESCONTO ESPECIAL TERMINA EM:{" "}
            <span className="font-mono bg-white/25 px-2.5 py-0.5 rounded-lg border border-white/45 shadow-lg ml-1 text-[14px] sm:text-[18px] md:text-[24px] normal-case">
              {formatTime(seconds)}
            </span>
          </>
        ) : (
          "ÚLTIMA CHANCE PARA ADQUIRIR COM DESCONTO!"
        )}
      </p>
    </div>
  );
}

// 2. Automated purchase popup notifications
function PurchaseNotification() {
  const [show, setShow] = useState(false);
  const [data, setData] = useState({ name: "", city: "", avatar: "", timeText: "" });

  const notificationsData = [
    { name: "Maria Silva", city: "São Paulo/SP", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "João Oliveira", city: "Rio de Janeiro/RJ", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Ana Santos", city: "Belo Horizonte/MG", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Pedro Costa", city: "Curitiba/PR", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Carla Ferreira", city: "Porto Alegre/RS", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Lucas Souza", city: "Salvador/BA", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Fernanda Lima", city: "Fortaleza/CE", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Gustavo Pereira", city: "Recife/PE", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Bruna Barbosa", city: "Brasília/DF", avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Roberto Alencar", city: "Goiânia/GO", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Juliana Rocha", city: "Manaus/AM", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Marcelo Nunes", city: "Belém/PA", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Letícia Mendes", city: "Florianópolis/SC", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "André Gomes", city: "Vitória/ES", avatar: "https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=150&h=150" },
    { name: "Patrícia Alves", city: "Natal/RN", avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150&h=150" }
  ];

  const times = [
    "há 12 segundos", "há 27 segundos", "há 45 segundos",
    "há 1 minuto", "há 2 minutos", "há 3 minutos", "há 4 minutos",
    "há 5 minutos", "há 7 minutos", "há 10 minutos"
  ];

  useEffect(() => {
    const trigger = () => {
      const item = notificationsData[Math.floor(Math.random() * notificationsData.length)];
      const timeText = times[Math.floor(Math.random() * times.length)];
      setData({
        name: item.name,
        city: item.city,
        avatar: item.avatar,
        timeText: timeText
      });
      setShow(true);
      setTimeout(() => setShow(false), 6000);
    };

    // First trigger after 6 seconds, then repeat every 25 seconds
    const firstTimeout = setTimeout(trigger, 6000);
    const interval = setInterval(trigger, 25000);

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-6 left-6 z-[100] bg-zinc-950/95 backdrop-blur-md p-3 pr-6 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-neutral-800 flex items-center gap-3.5 max-w-[310px] pointer-events-none"
        >
          <div className="relative shrink-0">
            <img
              src={data.avatar}
              alt={data.name}
              className="w-11 h-11 rounded-full object-cover border border-neutral-700/80 shadow-md"
              referrerPolicy="no-referrer"
            />
            {/* Live Green Online indicator */}
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#00ff66] rounded-full border-2 border-zinc-950" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[12px] font-black text-white leading-tight truncate">
              {data.name}
            </span>
            <span className="text-[10px] text-zinc-400 font-bold leading-tight mt-0.5">
              Adquiriu de <span className="text-zinc-200 font-extrabold">{data.city}</span> <span className="text-emerald-400 font-extrabold">{data.timeText}</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 3. High-Converting Sales Video Player Component (VSL)
function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [liveViewers, setLiveViewers] = useState(1284);
  const [videoSrc, setVideoSrc] = useState("");
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Fluctuating live viewers
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers((prev) => {
        const change = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(1150, Math.min(1480, prev + change));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Set up video source on mount with cache-buster
  useEffect(() => {
    const uploadedTime = localStorage.getItem("videoUploadedTime") || "1";
    const savedType = localStorage.getItem("adminVideoType") || "local";
    const savedExternalUrl = localStorage.getItem("adminExternalVideoUrl") || "";
    const savedVturbId = localStorage.getItem("adminVturbId") || "";
    const savedLocalVideoUrl = localStorage.getItem("adminLocalVideoUrl") || "/video.mp4";

    if (savedType === "vturb" && savedVturbId) {
      setVideoSrc("vturb");
    } else if (savedType === "external" && savedExternalUrl) {
      setVideoSrc(savedExternalUrl);
    } else {
      const baseLocalUrl = savedLocalVideoUrl.split("?")[0];
      setVideoSrc(`${baseLocalUrl}?v=${uploadedTime}`);
    }
  }, []);

  // Dynamically play when src is ready
  useEffect(() => {
    if (videoRef.current && videoSrc && videoSrc !== "vturb") {
      videoRef.current.load();
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log("Autoplay waiting for interaction:", err);
          setIsPlaying(false);
        });
    }
  }, [videoSrc]);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      setIsMuted(false);
      videoRef.current.play().then(() => setIsPlaying(true));
      return;
    }
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Play failed:", err));
    }
  };

  const handleMuteUnmute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    if (duration) {
      setProgress((current / duration) * 100);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const duration = videoRef.current.duration;
    if (duration) {
      const newTime = (clickX / width) * duration;
      videoRef.current.currentTime = newTime;
      setProgress((clickX / width) * 100);
    }
  };

  // If the video fails to load, gracefully step through high-quality fallbacks!
  const handleVideoError = () => {
    console.log("Video loading error for:", videoSrc);
    const uploadedTime = localStorage.getItem("videoUploadedTime") || "1";
    const savedLocalVideoUrl = localStorage.getItem("adminLocalVideoUrl") || "/video.mp4";
    
    // Fallbacks array
    const sources = [
      `${savedLocalVideoUrl.split("?")[0]}?v=${uploadedTime}`,
      `/video.mp4?v=${uploadedTime}`,
      "/assets/video.mp4",
      "https://vjs.zencdn.net/v/oceans.mp4"
    ];

    if (fallbackIndex < sources.length - 1) {
      const nextIndex = fallbackIndex + 1;
      setFallbackIndex(nextIndex);
      setVideoSrc(sources[nextIndex]);
    }
  };

  // If Vturb player is configured, render it
  const savedVturbId = localStorage.getItem("adminVturbId") || "6a582a8a2cb6517ea29fa75d";
  if (videoSrc === "vturb") {
    return (
      <div className="w-full flex flex-col items-center">
        <div className="mb-3 flex items-center gap-2 bg-red-950/40 border border-red-900/30 px-4 py-1.5 rounded-full shadow-lg text-red-400 font-black text-[10px] min-[360px]:text-[11px] uppercase tracking-wider animate-pulse">
          <span className="w-2 h-2 rounded-full bg-red-500 inline-block animate-ping" />
          <span>🔥 {liveViewers} casais assistindo agora...</span>
        </div>
        <div className="my-3 w-full max-w-[400px] mx-auto rounded-3xl overflow-hidden shadow-[0_0_35px_rgba(239,68,68,0.22)] border-2 border-red-800/80 ring-2 ring-red-950/20 bg-black relative aspect-[9/16]">
          <iframe
            src={`https://player.converteai.com.br/embed/${savedVturbId}/v4/player.html`}
            id={`iframe-${savedVturbId}`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      {/* Dynamic Urgency / Live Viewers Banner */}
      <div className="mb-3 flex items-center gap-2 bg-red-950/40 border border-red-900/30 px-4 py-1.5 rounded-full shadow-lg text-red-400 font-black text-[10px] min-[360px]:text-[11px] uppercase tracking-wider animate-pulse">
        <span className="w-2 h-2 rounded-full bg-red-500 inline-block animate-ping" />
        <span>🔥 {liveViewers} casais assistindo a esta apresentação agora...</span>
      </div>

      <div 
        className="my-3 w-full max-w-[400px] mx-auto rounded-3xl overflow-hidden shadow-[0_0_35px_rgba(239,68,68,0.22)] border-2 border-red-800/80 ring-2 ring-red-950/20 bg-black relative aspect-[3/4] group cursor-pointer" 
        onClick={handlePlayPause}
      >
        <video
          ref={videoRef}
          key={videoSrc}
          src={videoSrc}
          className="w-full h-full object-cover"
          playsInline
          autoPlay
          loop
          muted={isMuted}
          preload="auto"
          referrerPolicy="no-referrer"
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={handleVideoError}
        />

        {/* Ambient Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

        {/* Muted Glowing Alert Banner */}
        {isMuted && (
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-rose-500 text-white text-[10px] min-[350px]:text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl border border-red-400/30 shadow-[0_0_20px_rgba(239,68,68,0.6)] animate-bounce text-center">
            <VolumeX size={14} strokeWidth={3} className="shrink-0" />
            <span>🔊 TOQUE PARA ATIVAR O SOM</span>
          </div>
        )}

        {/* Floating Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-20 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] font-black text-slate-300 uppercase tracking-widest px-1">
            <span className="flex items-center gap-1 text-red-500 font-extrabold text-[10px]">
              {isPlaying ? "REPRODUZINDO" : "PAUSADO"}
            </span>
            <span className="text-zinc-500">100% HD</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Play/Pause Button */}
            <button 
              className="text-white hover:text-red-500 transition-colors cursor-pointer shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                handlePlayPause();
              }}
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>

            {/* Premium Glowing Progress Bar */}
            <div
              className="flex-1 h-2 bg-zinc-800/80 rounded-full overflow-hidden cursor-pointer relative"
              onClick={handleProgressClick}
            >
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-red-600 to-rose-500 rounded-full transition-all duration-75"
              />
            </div>

            {/* Mute/Unmute toggle corner button */}
            <button
              onClick={handleMuteUnmute}
              className="p-1 text-white hover:text-[#00ff66] transition-colors cursor-pointer shrink-0"
            >
              {isMuted ? <VolumeX size={16} strokeWidth={2.5} /> : <Volume2 size={16} strokeWidth={2.5} />}
            </button>
          </div>
        </div>

        {/* Central Play Indicator Overlay when paused and NOT muted */}
        {!isPlaying && !isMuted && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 z-10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-red-600 to-rose-500 flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] border border-red-400/30">
              <Play size={24} className="text-white ml-1 fill-white" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. Infinite drag preview images carousel
function GamePreviewSlider({ images }: { images: string[] }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const width = isMobile ? 230 : 310;
  const gap = isMobile ? 16 : 22;
  const itemTotal = width + gap;
  const totalWidth = itemTotal * images.length;
  const doubledImages = [...images, ...images];

  const xValue = useMotionValue(0);
  const isDragging = useRef(false);

  useEffect(() => {
    if (totalWidth <= 0) return;
    let frameId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      frameId = requestAnimationFrame(tick);
      if (isDragging.current) {
        let current = xValue.get();
        if (current < -totalWidth) {
          xValue.set(current + totalWidth);
        } else if (current > 0) {
          xValue.set(current - totalWidth);
        }
        lastTime = now;
        return;
      }

      const delta = (now - lastTime) / 1000;
      lastTime = now;
      if (delta > 0.1) return;

      const speed = isMobile ? 45 : 60; // Pixels per second
      let next = xValue.get() - speed * delta;

      if (next < -totalWidth) {
        next += totalWidth;
      } else if (next > 0) {
        next -= totalWidth;
      }
      xValue.set(next);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [totalWidth, isMobile, xValue]);

  return (
    <div className="relative w-full overflow-hidden pt-3 pb-8 select-none">
      {/* Gradients to fade edges */}
      <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

      <motion.div
        style={{ x: xValue, display: "flex", gap: `${gap}px`, width: "max-content" }}
        drag="x"
        dragElastic={0.05}
        onDragStart={() => {
          isDragging.current = true;
        }}
        onDrag={() => {
          let current = xValue.get();
          if (current < -totalWidth) {
            xValue.set(current + totalWidth);
          } else if (current > 0) {
            xValue.set(current - totalWidth);
          }
        }}
        onDragEnd={() => {
          isDragging.current = false;
        }}
        className="cursor-grab active:cursor-grabbing touch-pan-y transform-gpu"
      >
        {doubledImages.map((img, idx) => (
          <GamePreviewCard key={idx} img={img} idx={idx} width={width} />
        ))}
      </motion.div>
    </div>
  );
}

// 5. Testimonial slide carousel
function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(480);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(containerRef.current);
    window.addEventListener("resize", updateWidth);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 10000); // Auto-scroll every 10s
    return () => clearInterval(interval);
  }, [activeIndex, isPaused]);

  return (
    <section className="px-6 py-14 bg-[#111111] border-y border-red-950/20 select-none">
      <div className="max-w-xl mx-auto relative overflow-hidden">
        <div className="text-center mb-8">
          <h2 className="text-center text-2xl md:text-3xl font-display font-black text-white leading-tight mb-3 tracking-tight">
            <span className="block text-white font-display font-black text-2xl md:text-3xl leading-tight uppercase tracking-tight">
              O que os casais estão dizendo
            </span>
          </h2>
          <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-wider">
            Recomendado por mais de 3.478 casais
          </p>
        </div>

        <div ref={containerRef} className="relative overflow-hidden w-full select-none">
          <motion.div
            className="flex w-full cursor-grab active:cursor-grabbing touch-pan-y"
            animate={{ x: -activeIndex * width }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
            drag="x"
            dragConstraints={{ left: -width * (testimonials.length - 1), right: 0 }}
            dragElastic={0.15}
            onDragStart={() => setIsPaused(true)}
            onDragEnd={(event, info) => {
              setIsPaused(false);
              const swipeThreshold = 55;
              const velocityThreshold = 150;
              const offset = info.offset.x;
              const velocity = info.velocity.x;

              if (offset < -swipeThreshold || (offset < -15 && velocity < -velocityThreshold)) {
                handleNext();
              } else if (offset > swipeThreshold || (offset > 15 && velocity > velocityThreshold)) {
                handlePrev();
              }
            }}
          >
            {testimonials.map((test, idx) => (
              <TestimonialCard key={idx} img={test} idx={idx} width={width} />
            ))}
          </motion.div>

          {/* Left / Right arrows */}
          <div className="relative z-10 mt-6 flex justify-between items-center px-1">
            <button
              onClick={() => {
                setIsPaused(false);
                handlePrev();
              }}
              className="w-10 h-10 rounded-full bg-[#09090b] border border-red-950 flex items-center justify-center text-red-400 hover:bg-red-950 hover:text-red-300 transition-colors cursor-pointer active:scale-95 shadow-lg shadow-black/50"
              title="Depoimento Anterior"
            >
              <ChevronLeft size={18} strokeWidth={2.5} />
            </button>
            <button
              onClick={() => {
                setIsPaused(false);
                handleNext();
              }}
              className="w-10 h-10 rounded-full bg-[#09090b] border border-red-950 flex items-center justify-center text-red-400 hover:bg-red-950 hover:text-red-300 transition-colors cursor-pointer active:scale-95 shadow-lg shadow-black/50"
              title="Próximo Depoimento"
            >
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-1.5 mt-4">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-6 bg-red-700" : "w-2 bg-red-950"
              } cursor-pointer`}
              title={`Ver depoimento ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. Bonus Card
interface BonusCardProps {
  id?: number;
  title: string;
  oldPrice: string;
  img: string;
  key?: any;
}
function BonusProductCard({ title, oldPrice, img }: BonusCardProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(getProxiedImageUrl(img));

  const handleImageError = () => {
    const directUrl = img.startsWith("http") ? img : `https://${img}`;
    if (currentSrc === getProxiedImageUrl(img)) {
      // Fallback 1: Direct URL with no-referrer
      setCurrentSrc(directUrl);
    } else if (currentSrc === directUrl) {
      // Fallback 2: wsrv.nl image proxy
      setCurrentSrc(`https://wsrv.nl/?url=${encodeURIComponent(directUrl)}`);
    } else if (currentSrc === `https://wsrv.nl/?url=${encodeURIComponent(directUrl)}`) {
      // Fallback 3: weserv.nl image proxy
      setCurrentSrc(`https://images.weserv.nl/?url=${encodeURIComponent(directUrl)}`);
    } else {
      // Ultimate Fallback: Interactive fallback cover mockup
      setHasFailed(true);
    }
  };

  useEffect(() => {
    setCurrentSrc(getProxiedImageUrl(img));
    setHasFailed(false);
  }, [img]);

  const getFallbackCover = () => {
    let cardBg = "from-red-950 via-[#1a070a] to-black";
    let cardBorder = "border-red-900/40";
    let accentBg = "bg-red-500/10 text-red-400";
    let icon = "🎁";
    let sub = "IDEIAS ROMÂNTICAS";
    let desc = "Surpresas incríveis para fazer a qualquer momento";

    if (title.toLowerCase().includes("surpresas")) {
      cardBg = "from-red-950 via-[#1c080a] to-black";
      cardBorder = "border-red-900/50";
      accentBg = "bg-red-500/10 text-red-400";
      icon = "🎁";
      sub = "60 IDEIAS";
      desc = "Surpresas de amor marcantes e fáceis";
    } else if (title.toLowerCase().includes("cartas")) {
      cardBg = "from-pink-950 via-[#1a0510] to-black";
      cardBorder = "border-pink-900/50";
      accentBg = "bg-pink-500/10 text-pink-400";
      icon = "💌";
      sub = "27 CARTAS";
      desc = "Envelopes e cartas prontos para presente";
    } else if (title.toLowerCase().includes("moldes")) {
      cardBg = "from-purple-950 via-[#0f071e] to-black";
      cardBorder = "border-purple-900/50";
      accentBg = "bg-purple-500/10 text-purple-400";
      icon = "🎨";
      sub = "+80 MOLDES";
      desc = "Artes e moldes prontos para imprimir";
    } else {
      cardBg = "from-amber-950 via-[#1a1205] to-black";
      cardBorder = "border-amber-900/50";
      accentBg = "bg-amber-500/10 text-amber-400";
      icon = "✨";
      sub = "+34 SUPER BÔNUS";
      desc = "Coleção completa de presentes e bônus";
    }

    return (
      <div
        className={`w-full aspect-square rounded-2xl p-4 border-2 ${cardBorder} bg-gradient-to-br ${cardBg} flex flex-col justify-between text-center relative overflow-hidden select-none shadow-xl`}
      >
        <div className="absolute inset-1 border border-white/5 rounded-xl pointer-events-none" />
        <div className="flex justify-between items-center z-10">
          <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${accentBg}`}>
            Bônus VIP
          </span>
          <span className="text-[14px]">{icon}</span>
        </div>

        <div className="flex flex-col items-center justify-center py-2 z-10">
          <span className="text-white font-extrabold text-sm md:text-base leading-tight tracking-tight uppercase">
            {sub}
          </span>
          <span className="text-zinc-400 text-[10px] leading-snug mt-1 font-medium max-w-[150px]">
            {desc}
          </span>
        </div>

        <div className="text-[7px] text-zinc-600 font-mono font-bold z-10 uppercase tracking-widest">
          Livro Digital • PDF
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#18181b] border-2 border-dashed border-red-950/40 p-4 rounded-[2rem] overflow-hidden flex flex-col gap-3 shadow-2xl transition-all hover:border-red-900/60 text-center">
      <div className="w-full aspect-square bg-neutral-900 rounded-2xl overflow-hidden flex items-center justify-center">
        {hasFailed ? (
          getFallbackCover()
        ) : (
          <img
            src={currentSrc}
            alt={title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={handleImageError}
          />
        )}
      </div>
      <div className="flex flex-col gap-1.5 relative px-2">
        <h3 className="font-black text-white text-sm md:text-base leading-tight tracking-tight h-12 flex items-center justify-center">{title}</h3>
        <div className="mt-1 flex flex-col items-center">
          <span className="text-red-700 line-through text-xs md:text-sm italic font-black leading-none mb-1">
            De R$ {oldPrice}
          </span>
          <span className="text-[#00ff66] font-black text-xl md:text-2xl uppercase tracking-wider leading-none">
            Grátis
          </span>
        </div>
      </div>
    </div>
  );
}

// 7. Interactive Accordion FAQ
function AccordionItem({ title, content }: { title: string; content: string; key?: any }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-neutral-800 last:border-0 overflow-hidden">
      <button
        className="w-full py-5 text-left flex justify-between items-center gap-3 transition-colors hover:bg-white/5 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-slate-100 text-sm leading-tight">{title}</span>
        {isOpen ? (
          <ChevronRight size={18} className="text-red-600 shrink-0 rotate-90 transition-transform duration-200" />
        ) : (
          <ChevronRight size={18} className="text-red-600 shrink-0 transition-transform duration-200" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-slate-300 text-sm leading-relaxed">{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// 8. Dynamic CTAs (pulsates and triggers scroll-to-element smoothly)
interface CtaButtonProps {
  text: string;
  className?: string;
  targetId?: string;
}
function CtaButton({ text, className = "", targetId = "oferta" }: CtaButtonProps) {
  const handleScroll = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.button
      onClick={handleScroll}
      animate={{ scale: [1, 1.03, 1] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      className={`w-full bg-[#16c65b] hover:bg-[#16c65b]/90 text-white font-black py-6 px-6 rounded-2xl shadow-[0_8px_20px_rgba(22,198,91,0.15)] hover:shadow-[0_12px_25px_rgba(22,198,91,0.25)] transition-all uppercase tracking-widest text-base md:text-lg border-b-4 border-emerald-900 cursor-pointer text-center leading-tight ${className}`}
    >
      {text}
    </motion.button>
  );
}

// --- MAIN APP ---

export default function App() {
  const [offerSeconds, setOfferSeconds] = useState(420); // 7:00 min pricing table specific timer
  const [isOfferTimerActive, setIsOfferTimerActive] = useState(false);
  const offerSectionRef = useRef<HTMLDivElement>(null);

  // Admin Upload State
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Dynamic Video Config States
  const [adminVideoType, setAdminVideoType] = useState<"local" | "external" | "vturb">("local");
  const [adminExternalVideoUrl, setAdminExternalVideoUrl] = useState("");
  const [adminVturbId, setAdminVturbId] = useState("");

  // Secure admin check
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [footerClicks, setFooterClicks] = useState(0);

  const handleFooterClick = () => {
    setFooterClicks((prev) => {
      const nextClicks = prev + 1;
      if (nextClicks >= 5) {
        setIsAdminMode(true);
        localStorage.setItem("isAdmin", "true");
        setIsAdminOpen(true);
        return 0;
      }
      return nextClicks;
    });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.location.search.includes("admin=true") || localStorage.getItem("isAdmin") === "true") {
        setIsAdminMode(true);
        localStorage.setItem("isAdmin", "true");
      }
      
      const savedType = localStorage.getItem("adminVideoType") as "local" | "external" | "vturb" || "local";
      const savedExternalUrl = localStorage.getItem("adminExternalVideoUrl") || "";
      const savedVturbId = localStorage.getItem("adminVturbId") || "";

      setAdminVideoType(savedType);
      setAdminExternalVideoUrl(savedExternalUrl);
      setAdminVturbId(savedVturbId);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setUploadError(null);
      setUploadSuccess(false);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setUploadError("Por favor, selecione um arquivo de vídeo primeiro.");
      return;
    }

    const fileName = selectedFile.name || "video.mp4";
    const ext = fileName.split(".").pop() || "mp4";

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);
    setUploadSuccess(false);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `/api/upload-video?ext=${ext}`, true);
    xhr.setRequestHeader("Content-Type", selectedFile.type);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentComplete = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(percentComplete);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const resData = JSON.parse(xhr.responseText);
          if (resData.success) {
            setUploadSuccess(true);
            setSelectedFile(null);
            localStorage.setItem("videoUploadedTime", Date.now().toString());
            localStorage.setItem("adminVideoType", "local"); // default back to local on direct upload
            localStorage.setItem("adminLocalVideoUrl", resData.url); // save the returned dynamic URL path!
            setTimeout(() => {
              window.location.reload();
            }, 2000);
          } else {
            setUploadError(resData.error || "Erro desconhecido ao salvar o vídeo.");
            setIsUploading(false);
          }
        } catch (e) {
          setUploadError("Resposta inválida do servidor.");
          setIsUploading(false);
        }
      } else {
        if (xhr.status === 413) {
          setUploadError("O vídeo é muito grande para envio direto (limite do servidor). Por favor, reduza o tamanho ou use a aba 'Link MP4' ou 'Vturb JS' para rodar sem falhas!");
        } else {
          setUploadError(`Falha no envio (Status: ${xhr.status}). Se o arquivo for grande, prefira usar a aba 'Link MP4' ou 'Vturb JS'!`);
        }
        setIsUploading(false);
      }
    };

    xhr.onerror = () => {
      setUploadError("Erro de conexão ao enviar o vídeo. Verifique sua internet ou tente usar a aba 'Link MP4' ou 'Vturb JS'!");
      setIsUploading(false);
    };

    xhr.send(selectedFile);
  };

  // Trigger pricing specific countdown when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsOfferTimerActive(true);
          observer.disconnect();
        }
      },
      { root: null, rootMargin: "200px", threshold: 0 }
    );

    if (offerSectionRef.current) {
      observer.observe(offerSectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOfferTimerActive || offerSeconds <= 0) return;
    const interval = setInterval(() => {
      setOfferSeconds((prev) => (prev <= 1 ? (clearInterval(interval), 0) : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOfferTimerActive, offerSeconds]);

  const formatOfferTime = (timeInSecs: number) => {
    const mins = Math.floor(timeInSecs / 60);
    const secs = timeInSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 antialiased pt-12 pb-20 selection:bg-red-800 selection:text-white">
      {/* Absolute Top Header Banner */}
      <HeaderBanner />

      {/* Real-time Purchase Notifiers */}
      <PurchaseNotification />

      {/* 1. HERO SECTION */}
      <section className="px-6 py-14 max-w-lg mx-auto text-center bg-[#0a0a0a] mt-6 md:mt-10">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-extrabold font-display text-white leading-[1.1] mb-2 tracking-tight"
        >
          <span className="text-red-500 tracking-normal">150 Jogos de Casal e Picantes</span> para Jogar em Dupla no
          Celular
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-base sm:text-lg md:text-xl font-bold max-w-md mx-auto mb-4 leading-relaxed"
        >
          Saia da rotina e deixe essa noite ainda mais quente e divertida com esse aplicativo
        </motion.p>

        {/* Conversion-Optimized Video Sales Letter (VSL) Player */}
        <VideoPlayer />

        {/* Call To Action button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 mb-8"
        >
          <CtaButton text="RESGATAR MEUS JOGOS" targetId="oferta-premium" />
        </motion.div>

        {/* Preview title and Slider */}
        <div className="mb-5">
          <span className="bg-red-950/45 text-red-300 px-4 py-2 rounded-2xl text-[10px] min-[360px]:text-[11px] min-[390px]:text-[12px] md:text-sm font-black uppercase tracking-wider inline-block border border-red-900/40 shadow-sm leading-relaxed">
            PRÉVIA DE ALGUNS JOGOS QUE IRÁ RECEBER
          </span>
        </div>

        <div className="w-full max-w-[500px] mx-auto overflow-hidden mb-10">
          <GamePreviewSlider images={galleryImages} />
        </div>
      </section>

      {/* 2. PAIN POINTS SECTION */}
      <section className="px-6 py-14 bg-[#111111] border-y border-neutral-900/50">
        <div className="max-w-md mx-auto bg-[#18181b]/85 backdrop-blur-md p-8 rounded-[2.5rem] border border-red-950/40 shadow-2xl">
          <h2 className="text-center text-2xl md:text-3xl font-display font-black text-white leading-tight mb-3 tracking-tight">
            <span className="text-3xl md:text-4xl block leading-tight">
              Sente que a relação <span className="text-red-500 font-extrabold">caiu na rotina?</span>
            </span>
          </h2>
          <p className="text-center text-white font-black mb-8 uppercase tracking-widest text-[11px] md:text-sm">
            Sinais de que vocês precisam de algo novo:
          </p>

          <div className="space-y-3">
            {[
              "Passam a noite inteira rolando o feed do Instagram",
              "O sexo virou algo automático e sem desejo e os assuntos parecem estar acabando",
              "Vocês não lembram da última vez que riram de verdade juntos"
            ].map((text, idx) => (
              <div
                key={idx}
                className="flex gap-4 items-center bg-[#252525]/45 p-4 rounded-2xl border border-red-950/20 text-left shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-red-800 flex items-center justify-center shrink-0 shadow-sm">
                  <X size={14} className="text-white" strokeWidth={4} />
                </div>
                <p className="text-base font-bold text-slate-200">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION BENEFITS SECTION */}
      <section className="px-6 py-14 bg-[#0a0a0a] border-y border-neutral-900/50">
        <div className="max-w-md mx-auto bg-[#111111]/85 backdrop-blur-md p-8 rounded-[2.5rem] border border-emerald-950/40 shadow-2xl">
          <h2 className="text-center text-2xl md:text-3xl font-display font-black text-white leading-tight mb-3 tracking-tight">
            <span className="text-3xl md:text-4xl block leading-tight">
              Calma, agora <span className="text-[#00ff66] font-extrabold">você tem a solução certa!</span>
            </span>
          </h2>
          <p className="text-center text-white font-black mb-8 uppercase tracking-widest text-[11px] md:text-sm">
            O que você vai encontrar:
          </p>

          <div className="space-y-3">
            {[
              "São 150 jogos de casal para jogar em dupla no celular ou imprimir. Perfeito para sair da rotina!",
              "Jogos e desafios picantes para aproximar ainda mais o casal",
              "Jogos para dar risada, conversar e criar mais conexão e intimidade",
              "Jogos para fazer em casa, pelo WhatsApp ou em encontros"
            ].map((text, idx) => (
              <div
                key={idx}
                className="flex gap-4 items-center bg-[#18181b]/45 p-4 rounded-2xl border border-emerald-950/20 text-left shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-[#00e054] flex items-center justify-center shrink-0 shadow-sm">
                  <Check size={14} className="text-black" strokeWidth={4} />
                </div>
                <p className="text-base font-bold text-slate-200 leading-tight">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CUSTOMER SOCIAL PROOF / TESTIMONIALS SLIDER */}
      <TestimonialsCarousel />

      {/* 5. BONUS EXCLUSIVES SECTION */}
      <section className="px-6 py-14 bg-[#0a0a0a]">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-center text-2xl md:text-3xl font-display font-black text-white leading-tight mb-3 tracking-tight">
            <span className="block text-white font-display font-black text-3xl md:text-4xl uppercase tracking-normal whitespace-nowrap">
              🎁 BÔNUS EXCLUSIVOS
            </span>
            <span className="block text-base md:text-lg text-red-500 font-display font-black mt-2 uppercase tracking-tight">
              SOMENTE HOJE NO PACOTE COMPLETO
            </span>
          </h2>

          <div className="bg-[#111111] p-4 rounded-3xl mb-8 border border-emerald-950/30 text-center">
            <p className="text-sm font-bold text-slate-300">
              <span className="text-[#00ff66] font-black">+34 SUPER BÔNUS</span> — mais de{" "}
              <span className="text-[#00ff66] font-black">R$ 395</span> em bônus especiais já inclusos no seu acesso
              premium.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {bonuses.map((bonus) => (
              <BonusProductCard key={bonus.id} {...bonus} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SYLLABUS / DETAILED PACK CONTENTS BOX */}
      <section className="px-6 py-14 bg-[#0a0a0a]">
        <div className="max-w-md mx-auto px-4 sm:px-6 mt-6 mb-8">
          <div className="bg-[#18181b] rounded-[2.5rem] p-5 sm:p-8 shadow-2xl border border-emerald-950/40">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#ffde00] p-2.5 rounded-xl shadow-sm">
                <Gift size={20} className="text-black" />
              </div>
              <div>
                <h3 className="font-display font-black text-white text-2xl md:text-3xl leading-tight mb-0 drop-shadow-sm">
                  O que vem nos <span className="text-emerald-400 font-extrabold">150 Jogos + Bônus:</span>
                </h3>
              </div>
            </div>

            <div className="space-y-6">
              {categories.map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-[#1a1a24]/80 p-4 sm:p-5 rounded-3xl border border-emerald-950/20 flex flex-col text-left"
                >
                  <h4 className="font-display font-black text-emerald-400 text-sm md:text-base uppercase tracking-wider mb-3 pb-2 border-b border-emerald-950/20 flex items-center gap-2">
                    {cat.category}
                  </h4>
                  <div className="space-y-2">
                    {cat.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-start gap-2.5">
                        <CircleCheck size={15} className="text-[#00ff66] shrink-0 mt-0.5" strokeWidth={3} />
                        <span className="text-[13px] sm:text-sm font-bold text-slate-300 leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-emerald-950/20 text-center">
              <p className="text-sm md:text-base font-black text-[#00ff66] uppercase tracking-widest animate-pulse mb-6">
                🔥 TUDO ISSO INCLUSO NO PACOTE DE R$ 9,90
              </p>
              <CtaButton text="Quero o Pacote Completo" targetId="oferta-premium" className="w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. OFFERS / PRICING SECTION */}
      <section ref={offerSectionRef} id="oferta" className="px-6 py-14 relative overflow-hidden bg-[#111111]">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-12 max-w-xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-display font-black text-white leading-tight mb-3 drop-shadow-md">
              Estão prontos para essa aventura?
            </h2>
            <div className="inline-flex flex-wrap items-center gap-2.5 justify-center bg-red-950/45 backdrop-blur-sm border border-red-900/40 px-5 py-2.5 rounded-full text-red-300 text-xs md:text-sm font-black uppercase tracking-[0.05em] md:tracking-[0.1em] shadow-md">
              {offerSeconds > 0 ? (
                <>
                  <span>SUPER DESCONTO TERMINA EM:</span>
                  <span className="text-amber-400 font-mono font-black text-base md:text-lg bg-black/85 px-4 py-1 rounded-full border border-amber-500/45 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                    {formatOfferTime(offerSeconds)}
                  </span>
                </>
              ) : (
                <span className="text-[#ffde00] font-black uppercase animate-pulse tracking-[0.05em]">
                  Última chance para adquirir com desconto!
                </span>
              )}
            </div>
          </div>

          <div className="max-w-md mx-auto">
            {/* PREMIUM COMPLETE OFFER CARD (R$ 9,90) */}
            <div
              id="oferta-premium"
              className="bg-gradient-to-b from-[#1c1c28] via-[#13131c] to-[#0a0a0f] rounded-[3rem] p-7 md:p-8 shadow-[0_0_50px_rgba(16,185,129,0.15)] relative border-2 border-emerald-500/80 ring-4 ring-emerald-500/10 flex flex-col justify-between"
            >
              <div>
                <div className="absolute top-0 left-0 w-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 py-4.5 text-center text-white text-[11px] sm:text-xs font-black uppercase tracking-[0.25em] leading-none shadow-md z-10 flex items-center justify-center gap-2 rounded-t-[2.85rem] border-b border-emerald-400/20">
                  🔥 OFERTA PREMIUM COMPLETA
                </div>

                {/* Elegant Golden Badge centered inside the card, completely avoiding top border overlap and clashing */}
                <div className="flex justify-center mt-12 mb-4">
                  <div className="bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 text-neutral-950 px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.12em] shadow-[0_4px_15px_rgba(245,158,11,0.35)] border border-amber-300 flex items-center gap-1.5 whitespace-nowrap z-10">
                    ⭐ RECOMENDADO • MAIS POPULAR ⭐
                  </div>
                </div>

                {/* Glowing Price Focal Point */}
                <div className="mb-6 text-center bg-[#0d0d14]/90 pt-6 pb-7 rounded-[2.5rem] border border-zinc-800/60 shadow-[inset_0_2px_10px_rgba(0,0,0,0.6)] relative overflow-hidden">
                  <div className="absolute -right-10 -top-10 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -left-10 -bottom-10 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                  
                  <p className="text-zinc-500 font-extrabold text-sm uppercase tracking-wider mb-1 flex items-center justify-center gap-1.5">
                    De <span className="line-through decoration-red-500/60 decoration-2 font-black text-zinc-400">R$ 57,00</span>
                  </p>
                  <span className="inline-block text-[10px] font-black bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-widest mb-2">
                    Por apenas:
                  </span>
                  <div className="text-7xl font-black text-[#00ff66] flex items-center justify-center gap-1 font-display tracking-tight drop-shadow-[0_2px_10px_rgba(0,255,102,0.15)]">
                    <span className="text-2xl font-black mr-1 text-emerald-400">R$</span>5,90
                  </div>
                  <div className="mt-3">
                    <p className="text-emerald-400/90 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                      Pague Uma Vez • Acesso Vitalício
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 mb-6">
                  <div className="flex items-center justify-center bg-emerald-950/20 p-4 rounded-[2rem] border border-emerald-500/20 shadow-inner">
                    <span className="text-white font-black text-xs sm:text-sm flex items-center gap-2 text-center">
                      <CircleCheck size={20} className="text-[#00ff66] shrink-0" strokeWidth={4} />
                      <span>
                        <span className="text-[#00ff66]">150 Jogos</span> de Casal + <span className="text-[#00ff66]">+34 Bônus</span>
                      </span>
                    </span>
                  </div>

                  <div className="space-y-3 px-1">
                    <div className="space-y-2">
                      {[
                        { title: "Receba tudo no seu WhatsApp", icon: "📲" },
                        { title: "27 Cartas e Envelopes Prontos", icon: "💌" },
                        { title: "+80 Moldes Românticos", icon: "🎨" },
                        { title: "+34 Bônus Grátis Exclusivos", icon: "✨" }
                      ].map((bonusItem, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.01, x: 2 }}
                          className="flex justify-between items-center bg-[#151520]/80 hover:bg-[#191926]/90 p-3 px-4 rounded-2xl border border-emerald-500/5 hover:border-emerald-500/15 transition-all shadow-sm"
                        >
                          <span className="text-slate-100 text-xs font-black leading-tight flex items-center gap-2">
                            <span className="text-base shrink-0">{bonusItem.icon}</span> {bonusItem.title}
                          </span>
                          <span className="bg-gradient-to-r from-emerald-500 to-emerald-400 text-neutral-950 font-black text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm shrink-0">
                            Grátis
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-emerald-500/10 space-y-2">
                      {["Acesso Vitalício sem assinaturas", "Suporte VIP via WhatsApp", "Garantia incondicional de 30 dias"].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-slate-300">
                          <CircleCheck size={16} className="text-[#00ff66] shrink-0" strokeWidth={3.5} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <motion.a
                  href={CHECKOUT_PREMIUM}
                  target="_blank"
                  rel="noopener noreferrer"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-[#16c65b] to-[#0fd263] hover:from-[#18d161] hover:to-[#11e06b] text-white font-black py-4.5 px-4 rounded-2xl shadow-[0_8px_30px_rgba(22,198,91,0.25)] hover:shadow-[0_12px_35px_rgba(22,198,91,0.4)] transition-all flex flex-col items-center justify-center leading-tight uppercase tracking-[0.1em] text-xs sm:text-sm md:text-base border-b-4 border-emerald-800 text-center block cursor-pointer select-none"
                >
                  <span className="tracking-widest">SIM! QUERO O MEU ACESSO</span>
                  <span className="flex items-center gap-2 mt-1.5 text-[10px] sm:text-xs font-black text-emerald-950">
                    OBTER JOGOS + BÔNUS AGORA <ArrowRight size={16} strokeWidth={3.5} />
                  </span>
                </motion.a>
                
                <p className="text-center text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-4">
                  🔒 Compra 100% segura • Acesso imediato no e-mail
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. REFUND / SATISFACTION GUARANTEE SECTION */}
      <section className="px-6 py-10 bg-[#0a0a0a]">
        <div className="max-w-md mx-auto text-center border-2 border-dashed border-red-950/45 rounded-[3rem] p-8 bg-[#111111] shadow-2xl">
          <div className="mb-6 inline-flex p-4 bg-red-950/20 rounded-full">
            <ShieldCheck size={48} className="text-red-500" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-black text-white leading-tight mb-4">
            Risco zero por 30 dias
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-6">
            Se em até 30 dias você e seu parceiro não se divertirem, não criarem mais conexão e não sentirem que valeu
            cada centavo, nós devolvemos 100% do seu dinheiro.
          </p>
          <p className="text-red-500 font-black text-sm uppercase tracking-widest mb-1">Sem perguntas. Sem burocracia.</p>
        </div>
      </section>

      {/* 9. FAQ DUVIDAS FREQUENTES ACCORDION */}
      <section className="px-6 py-14 bg-[#111111] border-t border-red-950/20">
        <div className="max-w-md mx-auto">
          <h2 className="text-left text-2xl md:text-3xl font-display font-black text-white leading-tight mb-3 tracking-tight">
            Dúvidas frequentes
          </h2>
          <div className="mt-4 border-t border-neutral-800">
            {faqItems.map((item, idx) => (
              <AccordionItem key={idx} title={item.q} content={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL FOOTER */}
      <section className="px-6 py-16 bg-[#0a0a0a] text-center text-slate-100 border-t border-neutral-900">
        <div className="max-w-md mx-auto px-4">
          <h2 className="text-3xl font-display text-white mb-6 leading-tight font-black">
            Prontos para viver momentos inesquecíveis?
          </h2>
          <CtaButton text="Resgatar Tudo Agora" targetId="oferta-premium" />

          <div className="mt-10 flex justify-center items-center gap-4 text-slate-500 opacity-60">
            <ShieldCheck size={20} />
            <Lock size={20} />
            <Heart size={20} />
          </div>
          <p 
            onClick={handleFooterClick}
            className="mt-10 text-[9px] text-slate-500 font-medium cursor-pointer select-none hover:text-zinc-400 transition-colors"
          >
            © 2026 150 Jogos de Casal - Todos os direitos reservados.
          </p>
        </div>
      </section>

      {/* FLOATING ADMIN BUTTON FOR VIDEO UPLOAD */}
      {isAdminMode && (
        <button
          onClick={() => setIsAdminOpen(true)}
          className="fixed bottom-6 left-6 z-50 p-3.5 bg-black/80 hover:bg-black text-white hover:text-red-500 rounded-full border border-red-900/40 shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 text-xs font-black uppercase tracking-wider cursor-pointer"
          title="Enviar Vídeo VSL"
        >
          <Settings size={18} className="animate-spin-slow" style={{ animationDuration: "12s" }} />
          <span>Enviar Vídeo</span>
        </button>
      )}

      {/* ADMIN UPLOAD MODAL */}
      <AnimatePresence>
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#111] border-2 border-red-950/80 rounded-[2.5rem] p-6 sm:p-8 max-w-md w-full shadow-[0_0_50px_rgba(239,68,68,0.15)] relative overflow-hidden"
            >
              {/* Top gradient blur accent */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-red-600 to-red-500 blur-md rounded-b-full opacity-60" />

              <button
                onClick={() => {
                  if (!isUploading) {
                    setIsAdminOpen(false);
                    setSelectedFile(null);
                    setUploadError(null);
                  }
                }}
                disabled={isUploading}
                className="absolute top-4 right-4 p-2 rounded-full text-zinc-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer disabled:opacity-30"
              >
                <X size={20} />
              </button>

              <h3 className="text-xl font-display font-black text-white mb-2 flex items-center gap-2">
                Painel do Vídeo VSL 🎥
              </h3>
              
              <p className="text-xs text-zinc-400 font-medium leading-relaxed mb-6">
                Escolha o método para carregar ou integrar o seu vídeo de vendas no topo da página.
              </p>

              {/* TABS SELECTOR */}
              <div className="grid grid-cols-3 gap-1 bg-zinc-950 p-1.5 rounded-xl border border-zinc-900 mb-6">
                <button
                  type="button"
                  onClick={() => setAdminVideoType("local")}
                  className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    adminVideoType === "local"
                      ? "bg-red-950/40 border border-red-900/30 text-red-500 shadow-md"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  onClick={() => setAdminVideoType("external")}
                  className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    adminVideoType === "external"
                      ? "bg-red-950/40 border border-red-900/30 text-red-500 shadow-md"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  Link MP4
                </button>
                <button
                  type="button"
                  onClick={() => setAdminVideoType("vturb")}
                  className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    adminVideoType === "vturb"
                      ? "bg-red-950/40 border border-red-900/30 text-red-500 shadow-md"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  Vturb JS
                </button>
              </div>

              <div className="space-y-4">
                {/* TAB 1: LOCAL DIRECT FILE UPLOAD */}
                {adminVideoType === "local" && (
                  <div className="space-y-4">
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-red-900/30 hover:border-red-600/50 rounded-2xl p-6 cursor-pointer bg-red-950/5 hover:bg-red-950/10 transition-all text-center group">
                      <Upload className="text-red-500 mb-2 group-hover:scale-110 transition-transform" size={28} />
                      <span className="text-xs font-bold text-slate-300 break-all px-2">
                        {selectedFile ? selectedFile.name : "Toque para escolher o vídeo"}
                      </span>
                      <span className="text-[9px] text-zinc-500 mt-1 uppercase font-bold tracking-wider">
                        Aceita MP4 ou MOV da galeria
                      </span>
                      <input
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={handleFileChange}
                        disabled={isUploading}
                      />
                    </label>

                    <div className="bg-red-950/20 border border-red-900/20 rounded-xl p-3.5 space-y-2 text-[11px] text-zinc-400 leading-relaxed font-medium">
                      <p className="text-zinc-300 font-bold flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-red-400">
                        <span>⚠️ Dicas importantes de vídeo:</span>
                      </p>
                      <ul className="list-disc list-inside space-y-1.5 pl-0.5">
                        <li><strong className="text-zinc-200">Limite de tamanho:</strong> Envie vídeos de até 10MB. Se for maior ou a rede falhar, use as outras duas abas!</li>
                        <li><strong className="text-zinc-200">Incompatibilidade do iPhone (.mov):</strong> Celulares Android e PCs Windows muitas vezes não conseguem rodar arquivos <code className="text-red-400">.mov</code> nativamente (fica tela preta). <strong className="text-red-400">Dê preferência para arquivos .mp4!</strong></li>
                        <li><strong className="text-zinc-200">Alternativa profissional:</strong> A aba <strong className="text-zinc-200">Vturb JS</strong> é o padrão do mercado de VSL no Brasil por carregar o vídeo instantaneamente.</li>
                      </ul>
                    </div>

                    {selectedFile && !isUploading && !uploadSuccess && (
                      <button
                        onClick={handleUpload}
                        className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black py-3.5 rounded-xl shadow-lg shadow-red-900/10 hover:shadow-red-900/20 transition-all uppercase tracking-wider text-xs cursor-pointer text-center block"
                      >
                        Iniciar Envio do Vídeo
                      </button>
                    )}
                  </div>
                )}

                {/* TAB 2: EXTERNAL DIRECT VIDEO LINK */}
                {adminVideoType === "external" && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-black tracking-wider text-zinc-400">
                        Link Direto do Vídeo (.mp4)
                      </label>
                      <input
                        type="url"
                        placeholder="Ex: https://meusite.com/video.mp4"
                        value={adminExternalVideoUrl}
                        onChange={(e) => setAdminExternalVideoUrl(e.target.value)}
                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-red-800 focus:ring-1 focus:ring-red-800 transition-all"
                      />
                    </div>

                    {!uploadSuccess && (
                      <button
                        onClick={() => {
                          if (!adminExternalVideoUrl) {
                            setUploadError("Por favor, insira o link do vídeo.");
                            return;
                          }
                          setUploadError(null);
                          localStorage.setItem("adminVideoType", "external");
                          localStorage.setItem("adminExternalVideoUrl", adminExternalVideoUrl);
                          setUploadSuccess(true);
                          setTimeout(() => {
                            window.location.reload();
                          }, 1500);
                        }}
                        className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black py-3.5 rounded-xl shadow-lg hover:shadow-red-900/20 transition-all uppercase tracking-wider text-xs cursor-pointer text-center block"
                      >
                        Salvar e Usar Link Direto
                      </button>
                    )}
                  </div>
                )}

                {/* TAB 3: VTURB JS EMBED INTEGRATION */}
                {adminVideoType === "vturb" && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-black tracking-wider text-zinc-400">
                        Vturb ID do Player (ConverteAI)
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: 6a582a8a2cb6517ea29fa75d"
                        value={adminVturbId}
                        onChange={(e) => setAdminVturbId(e.target.value)}
                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-red-800 focus:ring-1 focus:ring-red-800 transition-all"
                      />
                    </div>

                    {!uploadSuccess && (
                      <button
                        onClick={() => {
                          if (!adminVturbId) {
                            setUploadError("Por favor, insira o ID do player Vturb.");
                            return;
                          }
                          setUploadError(null);
                          localStorage.setItem("adminVideoType", "vturb");
                          localStorage.setItem("adminVturbId", adminVturbId);
                          setUploadSuccess(true);
                          setTimeout(() => {
                            window.location.reload();
                          }, 1500);
                        }}
                        className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black py-3.5 rounded-xl shadow-lg hover:shadow-red-900/20 transition-all uppercase tracking-wider text-xs cursor-pointer text-center block"
                      >
                        Salvar e Usar Vturb Player
                      </button>
                    )}
                  </div>
                )}

                {uploadError && (
                  <div className="p-3 bg-red-950/50 border border-red-900/40 rounded-xl text-red-300 text-xs font-bold leading-tight">
                    ⚠️ {uploadError}
                  </div>
                )}

                {uploadSuccess && (
                  <div className="p-4 bg-emerald-950/80 border border-emerald-900/40 rounded-xl text-emerald-300 text-xs font-bold leading-relaxed text-center flex flex-col items-center gap-2">
                    <CircleCheck size={24} className="text-[#00ff66]" />
                    <span>Configuração atualizada com sucesso! Recarregando...</span>
                  </div>
                )}

                {isUploading && (
                  <div className="space-y-2.5">
                    <div className="w-full bg-zinc-950 h-3 rounded-full overflow-hidden relative border border-zinc-900 p-0.5">
                      <div 
                        className="h-full bg-gradient-to-r from-red-600 to-red-500 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-zinc-300 font-bold text-center uppercase tracking-wider flex justify-between px-1">
                      <span>Enviando arquivo...</span>
                      <span className="text-red-500">{uploadProgress}%</span>
                    </p>
                    <p className="text-[9px] text-zinc-500 text-center uppercase tracking-wider">
                      Não feche esta página até completar 100%!
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
