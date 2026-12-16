import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Phone,
  Mail,
  ExternalLink,
  Sparkles,
  CheckCheck,
  ChevronDown,
  Volume2,
  VolumeX,
  RotateCcw,
  Paperclip,
  ShieldCheck,
  Globe,
  Sprout,
  ArrowRight,
} from 'lucide-react';
import { CropixLogo } from './CropixLogo';

interface ChatMessage {
  id: string;
  sender: 'rep' | 'user';
  text: string;
  timestamp: string;
  link?: {
    text: string;
    url: string;
  };
  actionButton?: {
    label: string;
    action: () => void;
  };
}

interface LiveChatWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  initialPrompt?: string;
  onOpenInquiry?: (topic?: string) => void;
}

export const LiveChatWidget: React.FC<LiveChatWidgetProps> = ({
  isOpen,
  onToggle,
  initialPrompt,
  onOpenInquiry,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init-1',
      sender: 'rep',
      text: "Hello and welcome to Cropix International! I'm Ali Raza from our Global Export & Agronomy Desk. How can our trade team assist your enterprise today?",
      timestamp: 'Just now',
    },
    {
      id: 'msg-init-2',
      sender: 'rep',
      text: "You can ask about our Organic Aloe Vera project (200:1 & 100:1 grades), export shipping terms (FOB/CIF), private-label OEM, or request laboratory sample packs.",
      timestamp: 'Just now',
    },
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hasUnread, setHasUnread] = useState(true);
  const [showNotificationBadge, setShowNotificationBadge] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Play subtle synthesized audio beep using Web Audio API
  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.12); // A5

      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch {
      // AudioContext might be blocked before first user interaction
    }
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setHasUnread(false);
      setShowNotificationBadge(false);
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isTyping]);

  // Handle external initialPrompt if triggered
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleUserSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  const quickPromptChips = [
    {
      label: '🌿 Aloe Vera Specs & Portal',
      query: 'Tell me about the Cropix Aloe Vera Project specifications and grades.',
    },
    {
      label: '📦 Export MOQs & Lead Times',
      query: 'What are the minimum order quantities (MOQ) and production lead times?',
    },
    {
      label: '🚢 Incoterms & Dispatch Ports',
      query: 'Which shipping Incoterms and ports of departure do you support?',
    },
    {
      label: '🧪 Request CoA & Test Samples',
      query: 'How can our laboratory request pre-shipment botanical samples and CoAs?',
    },
    {
      label: '🏷️ OEM / Private Label Services',
      query: 'Do you offer custom formulations and private-label packaging?',
    },
  ];

  const handleUserSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    // Trigger simulated trade agent response
    setIsTyping(true);
    setTimeout(() => {
      const botResponse = generateAgentResponse(text);
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
      playChime();
    }, 900);
  };

  const generateAgentResponse = (userQuery: string): ChatMessage => {
    const q = userQuery.toLowerCase();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Aloe Vera inquiries
    if (q.includes('aloe') || q.includes('barbadensis') || q.includes('gel') || q.includes('powder') || q.includes('acemannan') || q.includes('aloin')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "Our flagship Organic Aloe Vera project cultivates genuine Aloe Barbadensis Miller across the Indus alluvial basin. We manufacture 4 standardized export grades:\n\n• 200:1 Freeze-Dried Micronized Crystals (Acemannan >10%, Aloin <10 ppm)\n• 100:1 Spray-Dried Water-Soluble Powder\n• 10:1 Liquid Concentrate\n• 1:1 Pure Decolorized Inner Fillet Gel\n\nAll batches are HPLC-verified, certified Halal, and accompanied by complete batch CoAs.",
        timestamp,
        link: {
          text: 'Visit Official Aloe Vera Portal: www.aloevera.cropixintel.com',
          url: 'https://www.aloevera.cropixintel.com',
        },
      };
    }

    // 2. MOQ inquiries
    if (q.includes('moq') || q.includes('minimum') || q.includes('quantity') || q.includes('volume') || q.includes('order size')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "Cropix operates structured B2B export tiers:\n\n• Raw Botanical Powders & Extracts: 25 kg – 100 kg for trial air freight; 500 kg – 1 MT for ocean containers.\n• Formulated Cosmetics & Janitorial Liquids: 2,000 – 5,000 retail units per SKU.\n• Molded Fiber Tableware: 10,000 units (full pallet) up to 20ft/40ft High Cube containers.\n\nWe provide flexible consolidation for regional franchise partners.",
        timestamp,
        actionButton: onOpenInquiry
          ? {
              label: 'Submit Official Commercial RFQ',
              action: () => onOpenInquiry('Export MOQ & Volume Inquiries'),
            }
          : undefined,
      };
    }

    // 3. Shipping / Ports / Incoterms
    if (q.includes('ship') || q.includes('port') || q.includes('incoterm') || q.includes('fob') || q.includes('cif') || q.includes('freight') || q.includes('container') || q.includes('karachi')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "We execute sea freight via Port Qasim and Karachi Port Trust (KICT/PICT/SAPT) on FOB, CFR, or CIF terms to GCC (Jebel Ali, Dammam), Europe (Rotterdam, Hamburg), the UK, and North America.\n\nFor high-value botanical extracts and pre-shipment samples, express air freight departs from Lahore (LHE) and Karachi (KHI) via DHL, FedEx, and Emirates SkyCargo.",
        timestamp,
      };
    }

    // 4. Samples / CoA / Lab testing
    if (q.includes('sample') || q.includes('coa') || q.includes('test') || q.includes('lab') || q.includes('spec') || q.includes('msds') || q.includes('heavy metal')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "We regularly dispatch 50g–250g certified pre-shipment sample kits via DHL/FedEx to commercial laboratories and procurement teams within 48–72 hours. Every kit includes a lot-specific Certificate of Analysis (HPLC assay, ICP-MS heavy metals, and microbial enumeration) along with the MSDS.",
        timestamp,
        actionButton: onOpenInquiry
          ? {
              label: 'Request Official Sample Kit',
              action: () => onOpenInquiry('Laboratory Test Sample Request'),
            }
          : undefined,
      };
    }

    // 5. OEM / Private Label
    if (q.includes('oem') || q.includes('private label') || q.includes('custom') || q.includes('formulat') || q.includes('brand') || q.includes('contract manufactur')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "Yes, Cropix offers end-to-end turnkey OEM/ODM contract manufacturing. We formulate custom aloe vera skincare, botanical hygiene gels, and institutional liquid soaps tailored to your required viscosity, active ingredient percentage, and fragrance preferences. We handle silkscreen labeling, custom bottle sourcing, and export documentation under your brand.",
        timestamp,
        actionButton: onOpenInquiry
          ? {
              label: 'Initiate OEM Formulation Proposal',
              action: () => onOpenInquiry('OEM & Private Label Manufacturing'),
            }
          : undefined,
      };
    }

    // 6. WhatsApp or Direct Contact
    if (q.includes('whatsapp') || q.includes('phone') || q.includes('call') || q.includes('contact') || q.includes('email') || q.includes('rep')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "You can speak directly with our Senior Export Officer on WhatsApp or via official correspondence:\n\n• Email: cropixinternational@gmail.com / info@cropixintel.com\n• Direct WhatsApp Trade Line: Available 24/7 for global buyers.\n• Head Office: Lahore, Pakistan.",
        timestamp,
        link: {
          text: 'Open WhatsApp Chat with Export Desk',
          url: 'https://wa.me/923000000000?text=Hello%20Cropix%20International%20Trade%20Desk,%20I%20am%20inquiring%20about%20your%20products.',
        },
      };
    }

    // 6. Blog & Botanical Researcher Inquiries
    if (q.includes('blog') || q.includes('research') || q.includes('publish') || q.includes('paper') || q.includes('author') || q.includes('university') || q.includes('pdf')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "Cropix International welcomes academic scholars, agronomists, and phytochemists to publish their botanical research papers, field trials, and monographs for FREE on our Open Research Hub. You can upload complete manuscripts with attached PDFs. All submissions undergo administrative review before publishing.",
        timestamp,
        link: {
          text: 'Explore Botanical Research Hub & Publish (#blog)',
          url: '#blog',
        },
      };
    }

    // 7. News Portal Inquiries
    if (q.includes('news') || q.includes('bulletin') || q.includes('cargo update') || q.includes('intelligence')) {
      return {
        id: `rep-${Date.now()}`,
        sender: 'rep',
        text: "You can track real-time maritime cargo flows, trade policy developments, and global agriculture commodity prices on our dedicated news and intelligence platform at www.cropixnews.cropixintel.com.",
        timestamp,
        link: {
          text: 'Visit News Portal: www.cropixnews.cropixintel.com',
          url: 'https://www.cropixnews.cropixintel.com',
        },
      };
    }

    // 8. Generic Fallback
    return {
      id: `rep-${Date.now()}`,
      sender: 'rep',
      text: "Thank you for reaching out. Our trade desk has logged your inquiry. To provide an exact quotation and technical specification sheet, please submit a brief RFQ or connect with our desk directly via email (cropixinternational@gmail.com). You can also browse our dedicated Aloe Vera portal at www.aloevera.cropixintel.com.",
      timestamp,
      link: {
        text: 'Visit www.aloevera.cropixintel.com',
        url: 'https://www.aloevera.cropixintel.com',
      },
      actionButton: onOpenInquiry
        ? {
            label: 'Submit Formal Commercial Inquiry',
            action: () => onOpenInquiry(`Inquiry from Chat: ${userQuery}`),
          }
        : undefined,
    };
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `msg-reset-${Date.now()}`,
        sender: 'rep',
        text: "Chat refreshed. How can Cropix International assist your trade operations today?",
        timestamp: 'Just now',
      },
    ]);
  };

  return (
    <>
      {/* 1. Minimized Floating Trigger Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
          
          {/* Notification Speech Bubble preview */}
          {showNotificationBadge && (
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white text-[#102B52] shadow-xl border border-[#E4E7EC] text-xs animate-bounce font-medium">
              <span className="w-2 h-2 rounded-full bg-[#43845B] animate-pulse" />
              <span>Questions? Chat with our Trade Desk</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNotificationBadge(false);
                }}
                className="text-slate-400 hover:text-slate-600 ml-1"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Launcher Pill Button */}
          <button
            type="button"
            onClick={onToggle}
            className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white shadow-2xl hover:shadow-cyan-900/40 border border-[#C5A04A]/50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Open Cropix Live Trade Chat"
          >
            {/* Live Green Pulsing Ring */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#43845B] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#43845B]" />
            </span>

            <div className="flex items-center gap-2 text-left">
              <MessageSquare className="w-4 h-4 text-[#C5A04A] group-hover:scale-110 transition-transform" />
              <div className="flex flex-col">
                <span className="text-xs font-bold tracking-wide text-white leading-tight">Live Trade Chat</span>
                <span className="text-[10px] text-[#E4CB83] leading-none">Online & Ready</span>
              </div>
            </div>

            {hasUnread && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C5A04A] text-[#081A33] text-[10px] font-extrabold flex items-center justify-center shadow-md animate-pulse">
                1
              </span>
            )}
          </button>
        </div>
      )}

      {/* 2. Expanded Floating Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[94vw] sm:w-[410px] h-[580px] max-h-[88vh] bg-white rounded-3xl shadow-2xl border border-[#D0D5DD] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header Bar */}
          <div className="p-4 bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white border-b border-[#C5A04A]/30 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              {/* Agent Avatar with Status */}
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-[#C5A04A]/60 flex items-center justify-center text-white font-bold text-sm">
                  AR
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#43845B] border-2 border-[#102B52]" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-white tracking-wide">Ali Raza</h4>
                  <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-[#C5A04A]/25 text-[#E4CB83]">
                    Export Desk
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 flex items-center gap-1">
                  <span>Cropix Trade Concierge</span>
                  <span>•</span>
                  <span className="text-[#85E0A3]">Instant Replies</span>
                </div>
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-1 text-slate-300">
              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title={soundEnabled ? 'Mute chimes' : 'Enable chimes'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              </button>

              <button
                type="button"
                onClick={handleResetChat}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title="Reset conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onToggle}
                className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer ml-1"
                title="Minimize chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Info Ribbon */}
          <div className="bg-[#F8F7F2] px-4 py-2 border-b border-[#E4E7EC] flex items-center justify-between text-[11px] text-[#697586]">
            <span className="flex items-center gap-1 font-medium text-[#102B52]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#43845B]" />
              Verified Enterprise Desk
            </span>
            <a
              href="https://www.aloevera.cropixintel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#916E1D] hover:text-[#102B52] font-semibold flex items-center gap-1 hover:underline"
            >
              <span>aloevera.cropixintel.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/60 text-xs">
            
            {/* Today timestamp pill */}
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-semibold">
                Official Trade Session • Today
              </span>
            </div>

            {/* Rendered Messages */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 leading-relaxed whitespace-pre-line shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-[#102B52] text-white rounded-br-xs'
                      : 'bg-white text-[#344054] border border-[#E4E7EC] rounded-bl-xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {/* Optional Embedded External Link */}
                  {msg.link && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/80">
                      <a
                        href={msg.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-[#102B52] hover:text-[#C5A04A] bg-[#F8F7F2] px-2.5 py-1.5 rounded-lg border border-[#E4E7EC] transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#C5A04A]" />
                        <span>{msg.link.text}</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>
                    </div>
                  )}

                  {/* Optional Action Button */}
                  {msg.actionButton && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200/80">
                      <button
                        type="button"
                        onClick={msg.actionButton.action}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] font-bold text-[11px] shadow-xs transition-all cursor-pointer"
                      >
                        <span>{msg.actionButton.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                <span className="text-[10px] text-slate-400 mt-1 px-1 flex items-center gap-1">
                  {msg.timestamp}
                  {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-[#43845B]" />}
                </span>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                  AR
                </div>
                <div className="bg-white border border-[#E4E7EC] px-3.5 py-2 rounded-2xl rounded-bl-xs flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#102B52] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#102B52] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#102B52] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-[10px] text-slate-400">Ali is typing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestion Chips */}
          <div className="px-3 py-2 bg-white border-t border-[#E4E7EC] overflow-x-auto flex items-center gap-1.5 no-scrollbar shrink-0">
            {quickPromptChips.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleUserSendMessage(chip.query)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-[#F8F7F2] hover:bg-[#102B52] text-[#475467] hover:text-white border border-[#E4E7EC] text-[11px] font-medium transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input & Communication Controls */}
          <div className="p-3 bg-white border-t border-[#E4E7EC] shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUserSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your trade question or product query..."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs text-[#102B52] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C5A04A] focus:border-[#C5A04A]"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 rounded-xl bg-[#102B52] disabled:bg-slate-300 text-white hover:bg-[#081A33] transition-all cursor-pointer disabled:cursor-not-allowed shrink-0"
                title="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Escalation Links */}
            <div className="flex items-center justify-between pt-2 px-1 text-[11px] text-slate-500">
              <span className="flex items-center gap-1 text-slate-400">
                Direct Escalation:
              </span>

              <div className="flex items-center gap-3">
                <a
                  href="https://wa.me/923000000000?text=Hello%20Cropix%20Trade%20Desk,%20I%20am%20inquiring%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#43845B] hover:underline font-semibold"
                >
                  <Phone className="w-3 h-3" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href="mailto:cropixinternational@gmail.com?subject=Export%20Inquiry%20via%20Cropix%20Live%20Chat"
                  className="inline-flex items-center gap-1 text-[#102B52] hover:underline font-semibold"
                >
                  <Mail className="w-3 h-3" />
                  <span>Email Desk</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      )}
    </>
  );
};
