"use client";

import { Mail } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const field =
  "mt-2 w-full rounded-lg border border-border-strong bg-background px-4 text-base placeholder:text-muted-foreground";

/** Writes an email draft. Nothing is sent or stored by the site. */
export function MessageForm({ email, topics }: { email: string; topics: string[] }) {
  const [topic, setTopic] = useState(topics[0] ?? "");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const subject = name.trim() ? `${topic}, from ${name.trim()}` : topic;
  const body = [message.trim(), name.trim()].filter(Boolean).join("\n\n").replace(/\n/g, "\r\n");
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

  return (
    <div className="grid gap-6">
      <fieldset>
        <legend className="font-medium">What is it about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {topics.map((item) => (
            <label
              key={item}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-border-strong px-4 transition-colors hover:bg-surface-2 has-checked:border-primary-text has-checked:bg-surface-2 has-checked:font-medium has-checked:text-primary-text has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name="topic"
                value={item}
                checked={topic === item}
                onChange={() => setTopic(item)}
                className="sr-only"
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block font-medium">
        Your name
        <input
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={cn(field, "h-12 font-normal")}
        />
      </label>
      <label className="block font-medium">
        Message
        <textarea
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={cn(field, "block resize-y py-3 leading-relaxed font-normal")}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={href} className={buttonVariants()}>
          <Mail aria-hidden="true" />
          Open in email app
        </a>
        <p className="max-w-xs text-sm text-muted-foreground">
          This opens a draft for you to check and send. The site does not store it.
        </p>
      </div>
    </div>
  );
}
