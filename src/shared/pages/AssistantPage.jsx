import React from "react";
import {
  Bot,
} from "lucide-react";
import { Button } from "../../components/FormControls.jsx";
import { Input } from "../../utils.jsx";

export default function AssistantPage({ assistantAnswer, setAssistantAnswer, form, setForm, notify }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>AgriVision Assistant 🤖</h1>
      <p>
        Ask about crop stages, farm records or what to discuss with your KVK
        officer.
      </p>
      <div className="mp-assistant-suggestions">
        {[
          "How do I monitor my crop this week?",
          "What should I record in my farm diary?",
          "How do I compare buyer offers?",
        ].map((x) => (
          <button onClick={() => setForm({ question: x })}>{x}</button>
        ))}
      </div>
      <Input
        label="Your question"
        value={form.question || ""}
        onChange={(v) => setForm({ ...form, question: v })}
      />
      <Button
        onClick={() => {
          if (!form.question?.trim()) {
            notify("Type a question first");
            return;
          }
          setAssistantAnswer(
            "I can help you organise your farm records. Check the current crop stage, note soil moisture, inspect leaves and record any symptoms. For pesticide, fertilizer or irrigation doses, confirm with your local KVK / ANGRAU based on crop, variety, soil test and weather. This demo does not connect to an AI service.",
          );
        }}
      >
        Get guidance
      </Button>
      {assistantAnswer && (
        <div className="mp-auth-note mp-assistant-answer">
          <Bot />
          <span>{assistantAnswer}</span>
        </div>
      )}
    </section>
  );
}
