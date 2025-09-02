import { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 أهلاً بك! أنا بوت خدمة العملاء. كيف أقدر أساعدك؟" }
  ]);
  const [input, setInput] = useState("");

  const faq = {
    "مواعيد العمل": "⏰ نحن نعمل من السبت إلى الخميس من 9 صباحاً حتى 9 مساءً.",
    "الأسعار": "💰 أسعارنا تبدأ من 100 ريال وتشمل ضمان لمدة سنة.",
    "التواصل": "📞 يمكنك التواصل معنا على الرقم: 0500000000 أو عبر البريد info@example.com"
  };

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    const userMsg = { sender: "user", text };
    setMessages([...messages, userMsg]);

    let reply = "❓ عذراً، لم أفهم. يمكنك أن تسأل عن: مواعيد العمل، الأسعار، التواصل";

    Object.keys(faq).forEach((key) => {
      if (text.includes(key)) {
        reply = faq[key];
      }
    });

    setMessages((prev) => [...prev, userMsg, { sender: "bot", text: reply }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl flex flex-col border border-indigo-200">
        {/* رأس البوت */}
        <div className="p-4 bg-indigo-600 text-white text-center rounded-t-2xl font-bold">
          🤖 بوت خدمة العملاء
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-2 rounded-xl max-w-xs ${
                msg.sender === "bot" ? "bg-indigo-100 text-gray-800 self-start" : "bg-indigo-500 text-white self-end"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        {/* أزرار جاهزة */}
        <div className="p-3 flex gap-2 justify-center border-t bg-indigo-50 flex-wrap">
          {Object.keys(faq).map((key) => (
            <button
              key={key}
              onClick={() => handleSend(key)}
              className="bg-indigo-500 text-white px-3 py-1 rounded-xl shadow hover:bg-indigo-600 transition"
            >
              {key}
            </button>
          ))}
        </div>

        {/* إدخال يدوي */}
        <div className="p-4 border-t flex gap-2 bg-white">
          <input
            type="text"
            className="flex-1 border rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="اكتب سؤالك..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={() => handleSend()}
            className="bg-indigo-600 text-white rounded-xl px-4 py-2 hover:bg-indigo-700 transition"
          >
            إرسال
          </button>
        </div>
      </div>
    </div>
  );
}

/* ملف إعداد خاص بـ Vercel لتجنب مشكلة 404 */
// أنشئ ملف vercel.json في جذر المشروع وضع بداخله:
// {
//   "rewrites": [
//     { "source": "/(.*)", "destination": "/" }
//   ]
// }
