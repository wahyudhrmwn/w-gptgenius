"use client";

import {
  fetchUserTokensById,
  generateChatResponse,
  subtractTokens,
} from "@/utils/action";
import { useAuth } from "@clerk/nextjs";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";

const Chat = () => {
  const { userId } = useAuth();

  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const { mutate, isPending } = useMutation({
    mutationFn: async (query) => {
      const currentTokens = await fetchUserTokensById(userId);
      if (currentTokens < 100) {
        toast.error("Token balance too low...");
        return;
      }
      const response = await generateChatResponse([...messages, query]);
      if (!response) {
        toast.error("Something went wrong..");
        return;
      }

      setMessages((prev) => [...prev, response.message]);

      const newTokens = await subtractTokens(userId, response.tokens);
      toast.success(`${newTokens} tokens remaining...`);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = { role: "user", content: text };
    mutate(query);
    setMessages((prev) => [...prev, query]);
    setText("");
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] grid grid-rows-[1fr,auto]">
      <div>
        {messages.map(({ role, content }, index) => {
          const avatar = role === "user" ? "🧠" : "🤖";
          const bcg = role === "user" ? "bg-base-200" : "bg-base-100";
          return (
            <div
              key={index}
              className={`${bcg} flex py-4 sm:py-6 -mx-4 sm:-mx-8 px-4 sm:px-8 text-base sm:text-xl leading-relaxed border-b border-base-300`}
            >
              <span className="mr-3 sm:mr-4 text-lg sm:text-xl flex-shrink-0">
                {avatar}
              </span>
              <p className="max-w-full sm:max-w-3xl break-words">{content}</p>
            </div>
          );
        })}

        {isPending ? <span className="loading"></span> : null}
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl pt-8 sm:pt-12">
        <div className="flex flex-col sm:flex-row sm:join w-full gap-2 sm:gap-0">
          <input
            type="text"
            placeholder="Messages GPTGenius"
            className="input input-bordered w-full sm:join-item"
            value={text}
            required
            onChange={(e) => setText(e.target.value)}
          />
          <button
            className="btn btn-primary w-full sm:w-auto sm:join-item"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "please wait..." : "ask question"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;
