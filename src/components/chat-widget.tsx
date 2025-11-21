"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
    role: "user" | "bot";
    content: string;
};

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "bot", content: "Hello Prosecutor. I am Emilia Henderson, your JWM Legal AI. How can I assist you with the Wildlife Conservation Act today?" }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
        setInput("");
        setIsTyping(true);

        // Simulate backend processing
        setTimeout(() => {
            let botResponse = "I can help you find relevant case precedents for that.";
            if (userMsg.toLowerCase().includes("tiger")) {
                botResponse = "Under Section 68 of the Wildlife Conservation Act 2010, possession of a Malayan Tiger (Totally Protected) carries a mandatory imprisonment of up to 5 years.";
            } else if (userMsg.toLowerCase().includes("penalty")) {
                botResponse = "Recent amendments have increased the maximum penalty for trafficking protected species to RM1 million and 15 years imprisonment.";
            }

            setMessages((prev) => [...prev, { role: "bot", content: botResponse }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end space-y-4">
            {isOpen && (
                <Card className="w-[350px] shadow-2xl border-slate-200 dark:border-slate-800 animate-in slide-in-from-bottom-5 fade-in duration-300">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 bg-slate-900 text-white rounded-t-xl">
                        <div className="flex items-center gap-2">
                            <Bot className="h-5 w-5 text-yellow-500" />
                            <div>
                                <CardTitle className="text-sm font-bold">Emilia Henderson</CardTitle>
                                <p className="text-[10px] text-slate-400 font-medium leading-none">Virtual Assistant</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white h-8 w-8" onClick={() => setIsOpen(false)}>
                            <X className="h-5 w-5" />
                        </Button>
                    </CardHeader>
                    <CardContent className="p-4 h-[300px] overflow-y-auto bg-slate-50 dark:bg-slate-900/50" ref={scrollRef}>
                        <div className="space-y-4">
                            {messages.map((m, i) => (
                                <div key={i} className={cn("flex w-full", m.role === "user" ? "justify-end" : "justify-start")}>
                                    <div className={cn(
                                        "max-w-[80%] rounded-lg px-3 py-2 text-sm",
                                        m.role === "user"
                                            ? "bg-yellow-500 text-slate-900 font-medium rounded-br-none"
                                            : "bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-100 border shadow-sm rounded-bl-none"
                                    )}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white dark:bg-slate-800 border shadow-sm rounded-lg rounded-bl-none px-3 py-2">
                                        <div className="flex gap-1">
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter className="p-3 border-t bg-white dark:bg-slate-950 rounded-b-xl">
                        <form
                            className="flex w-full gap-2"
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        >
                            <Input
                                placeholder="Ask about laws or cases..."
                                className="h-9 text-sm"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                            <Button type="submit" size="icon" className="h-9 w-9 bg-slate-900 hover:bg-slate-800 text-white">
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardFooter>
                </Card>
            )}

            <Button
                size="lg"
                className={cn(
                    "h-14 w-14 rounded-full shadow-xl transition-all duration-300",
                    isOpen ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100 bg-slate-900 hover:bg-slate-800 text-yellow-500 border-2 border-yellow-500"
                )}
                onClick={() => setIsOpen(true)}
            >
                <Bot className="h-8 w-8" />
            </Button>
        </div>
    );
}

// Force rebuild
