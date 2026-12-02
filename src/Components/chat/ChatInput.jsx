import { Send } from "lucide-react";

function ChatInput({ message, setMessage, onSend }) {
  const MAX_LENGTH = 2000;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (message.trim()) {
        onSend();
      }
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value.slice(0, MAX_LENGTH));
  };

  return (
    <footer className="shrink-0 border-t border-slate-200 bg-white px-3 py-3 sm:px-6 sm:py-4">
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
          <textarea
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Write a message..."
            rows={1}
            maxLength={MAX_LENGTH}
            aria-label="Write a message"
            className="max-h-32 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-2.5 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400 sm:text-[15px]"
          />

          <button
            type="button"
            onClick={onSend}
            disabled={!message.trim()}
            aria-label="Send message"
            className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
          >
            <Send size={18} />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between px-1">
          <p className="hidden text-[11px] text-slate-400 sm:block">
            <span className="font-semibold text-slate-500">Enter</span> to send
            <span className="mx-1.5">·</span>
            <span className="font-semibold text-slate-500">Shift + Enter</span>{" "}
            for a new line
          </p>

          <span className="ml-auto text-[10px] text-slate-400">
            {message.length}/{MAX_LENGTH}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default ChatInput;