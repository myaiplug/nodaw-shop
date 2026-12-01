import { platforms } from "@/data/products";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-void pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan to-magenta flex items-center justify-center">
                <span className="font-bold text-void text-xs">N</span>
              </div>
              <span className="font-semibold">NoDAW Labs</span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Local-first audio tools for producers who own their process.
              Built with heart in Louisville, KY. No subscriptions.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
              Platforms
            </h4>
            <ul className="space-y-3">
              {platforms.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 hover:text-cyan transition-colors"
                  >
                    {p.name}
                    <span className="text-white/30 ml-2 text-xs">
                      {p.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
              Store
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <a
                  href="https://czs0pi-se.myshopify.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors"
                >
                  Shopify Storefront
                </a>
              </li>
              <li>
                <a
                  href="https://czs0pi-se.myshopify.com/products/liminal-ai-stem-splitter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors"
                >
                  Liminal StemSplit
                </a>
              </li>
              <li>
                <a
                  href="https://czs0pi-se.myshopify.com/products/nodaw-coproducer-audio-quality-analyzer-repair-tool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan transition-colors"
                >
                  CoProducer PRO
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <span>
            © {new Date().getFullYear()} NoDAW Labs · bZ / Beat Mob Collective
          </span>
          <span>Built with ❤️ in Louisville, KY</span>
        </div>
      </div>
    </footer>
  );
}
