// // import { useState } from "react";
// // import { askGemini } from "../utils/gemini";
// // import { MessageCircle, X } from "lucide-react";
// // import { Card } from "./ui/card";
// // import { Input } from "./ui/input";
// // import { Button } from "./ui/button";

// // interface Message {
// //   sender: "user" | "bot";
// //   text: string;
// // }

// // export function Chatbot() {
// //   const [open, setOpen] = useState(false);
// //   const [messages, setMessages] = useState<Message[]>([
// //     { sender: "bot", text: "Hi 👋 How can I help you today?" },
// //   ]);
// //   const [input, setInput] = useState("");
// //   const [loading, setLoading] = useState(false);

// //   const sendMessage = async () => {
// //     if (!input.trim()) return;

// //     const userMsg: Message = { sender: "user", text: input };
// //     setMessages((prev) => [...prev, userMsg]);
// //     setInput("");
// //     setLoading(true);

// //     const reply = await askGemini(input);

// //     setMessages((prev) => [
// //       ...prev,
// //       { sender: "bot", text: reply },
// //     ]);

// //     setLoading(false);
// //   };

// //   return (
// //     <>
// //       {/* Chat Window */}
// //       {open && (
// //         <div className="fixed bottom-20 right-6 w-80 z-50">
// //           <Card className="flex flex-col h-[420px] shadow-xl">
// //             {/* Header */}
// //             <div className="flex items-center justify-between p-3 border-b">
// //               <span className="font-semibold">AI Assistant</span>
// //               <X
// //                 className="cursor-pointer"
// //                 onClick={() => setOpen(false)}
// //               />
// //             </div>

// //             {/* Messages */}
// //             <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
// //               {messages.map((m, i) => (
// //                 <div
// //                   key={i}
// //                   className={`p-2 rounded-lg max-w-[80%] ${
// //                     m.sender === "user"
// //                       ? "bg-teal-600 text-white ml-auto"
// //                       : "bg-gray-100 text-gray-900"
// //                   }`}
// //                 >
// //                   {m.text}
// //                 </div>
// //               ))}
// //               {loading && (
// //                 <div className="text-gray-500 text-xs">Typing...</div>
// //               )}
// //             </div>

// //             {/* Input */}
// //             <div className="p-2 border-t flex gap-2">
// //               <Input
// //                 value={input}
// //                 placeholder="Ask something..."
// //                 onChange={(e) => setInput(e.target.value)}
// //                 onKeyDown={(e) => e.key === "Enter" && sendMessage()}
// //               />
// //               <Button onClick={sendMessage}>Send</Button>
// //             </div>
// //           </Card>
// //         </div>
// //       )}

// //       {/* Floating Button */}
// //       <button
// //         onClick={() => setOpen(!open)}
// //         className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-lg hover:bg-teal-700 z-50"
// //       >
// //         <MessageCircle />
// //       </button>
// //     </>
// //   );
// // }
// import { useState } from "react";
// import { MessageCircle, X } from "lucide-react";

// export function Chatbot() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       {open && (
//         <div
//           style={{
//             position: "fixed",
//             bottom: "90px",
//             right: "20px",
//             width: "300px",
//             height: "400px",
//             background: "white",
//             border: "1px solid #ddd",
//             borderRadius: "10px",
//             zIndex: 999999,
//           }}
//         >
//           <div
//             style={{
//               padding: "10px",
//               borderBottom: "1px solid #ddd",
//               display: "flex",
//               justifyContent: "space-between",
//             }}
//           >
//             <strong>AI Assistant</strong>
//             <X onClick={() => setOpen(false)} style={{ cursor: "pointer" }} />
//           </div>

//           <div style={{ padding: "10px" }}>
//             Chat is working 👍
//           </div>
//         </div>
//       )}

//       <button
//         onClick={() => setOpen(!open)}
//         style={{
//           position: "fixed",
//           bottom: "20px",
//           right: "20px",
//           width: "56px",
//           height: "56px",
//           borderRadius: "50%",
//           background: "#0d9488",
//           color: "white",
//           border: "none",
//           zIndex: 999999,
//           cursor: "pointer",
//         }}
//       >
//         <MessageCircle />
//       </button>
//     </>
//   );
// }
import { useState } from "react";
import { askGemini } from "../utils/gemini";
import { MessageCircle, X } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface Message {
  sender: "user" | "bot";
  text: string;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hi 👋 How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setInput("");
    setLoading(true);

    const reply = await askGemini(input);

    setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    setLoading(false);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 w-80 z-[999999] pointer-events-auto">
          <Card className="flex flex-col h-[420px] shadow-xl">
            <div className="flex items-center justify-between p-3 border-b">
              <span className="font-semibold">AI Assistant</span>
              <X className="cursor-pointer" onClick={() => setOpen(false)} />
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg max-w-[80%] ${
                    m.sender === "user"
                      ? "bg-teal-600 text-white ml-auto"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {loading && <div className="text-xs text-gray-400">Typing...</div>}
            </div>

            <div className="p-2 border-t flex gap-2">
              <Input
                value={input}
                placeholder="Ask something..."
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <Button onClick={sendMessage}>Send</Button>
            </div>
          </Card>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full 
                   bg-teal-600 text-white flex items-center 
                   justify-center shadow-lg hover:bg-teal-700 
                   z-[999999] pointer-events-auto"
      >
        <MessageCircle />
      </button>
    </>
  );
}
