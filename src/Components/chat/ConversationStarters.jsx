import { Loader2, Sparkles, RefreshCw, MessageCircle } from "lucide-react";

function ConversationStarters({
  starters,
  isLoading,
  error,
  onGenerate,
  onPick,
}) {
  return (
    <section className="shrink-0 border-t border-slate-200 bg-white px-3 py-4 sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        {starters.length === 0 ? (
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={onGenerate}
              disabled={isLoading}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating suggestions...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Suggest conversation starters
                </>
              )}
            </button>

            {error && (
              <p className="text-xs font-medium text-red-500">{error}</p>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Sparkles size={15} />
                </span>
                Conversation starters
              </p>

              <button
                type="button"
                onClick={onGenerate}
                disabled={isLoading}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-blue-600 disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <RefreshCw size={13} />
                )}
                Regenerate
              </button>
            </div>

            {error && (
              <p className="mb-2 text-xs font-medium text-red-500">{error}</p>
            )}

            <div className="flex flex-col gap-2">
              {starters.map((starter, index) => (
                <button
                  key={`${starter}-${index}`}
                  type="button"
                  onClick={() => onPick(starter)}
                  className="group flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-left text-sm leading-5 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:px-4"
                >
                  <MessageCircle
                    size={16}
                    className="mt-0.5 shrink-0 text-slate-400 transition group-hover:text-blue-500"
                  />

                  <span>{starter}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ConversationStarters;
