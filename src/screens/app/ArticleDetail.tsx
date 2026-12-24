// Article detail — sample screen (EN/HI), opened from Latest Updates &
// Articles list or the Daily Activity feed cards.
import { Icon } from '@iconify/react';
import { ARTICLES, openArticle, useArticleLang } from './Articles';
import LikeButton from '../../components/LikeButton';

export default function ArticleDetail({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const hi = useArticleLang();
  const id = localStorage.getItem('careflow-article');
  const a = ARTICLES.find(x => x.id === id) || ARTICLES[0];
  const related = ARTICLES.filter(x => x.id !== a.id).slice(0, 2);
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <div className="bg-card px-5 h-[68px] box-border border-b border-border shadow-sm flex items-center gap-3 shrink-0">
        <button aria-label="Back" onClick={() => onNavigate('articles')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent shrink-0">
          <Icon icon="lucide:chevron-left" className="text-lg" />
        </button>
        <div className="min-w-0">
          <h1 className="text-base font-heading font-bold text-foreground leading-tight truncate">{hi ? a.tagHi : a.tag}</h1>
          <p className="text-[11px] text-muted-foreground">{a.mins} {hi ? 'मिनट पढ़ें' : 'min read'}</p>
        </div>
        <button aria-label="Share" onClick={() => { navigator.clipboard?.writeText(window.location.href)?.catch(() => undefined); toast(hi ? 'लिंक कॉपी हो गया (डेमो)' : 'Link copied (demo)'); }}
          className="ml-auto w-10 h-10 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent shrink-0">
          <Icon icon="lucide:share-2" className="text-base" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="aspect-video w-full relative bg-muted">
          <img src={a.image} alt="" className="w-full h-full object-contain" width="1536" height="1024" />
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">{hi ? a.tagHi : a.tag}</span>
        </div>
        <div className="px-5 pt-4 space-y-3">
          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span className="font-semibold text-foreground">{a.author}</span><span>•</span><span>{hi ? a.whenHi : a.when}</span>
          </div>
          <h2 className="text-xl font-heading font-extrabold text-foreground leading-snug">{hi ? a.titleHi : a.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed font-medium">{hi ? a.excerptHi : a.excerpt}</p>
          {(hi ? a.bodyHi : a.body).map((p, i) => (
            <p key={i} className="text-sm text-foreground/90 leading-relaxed">{p}</p>
          ))}
          <div className="flex items-center justify-between border-t border-border pt-3">
            <LikeButton id={'article-' + a.id} count={a.likes} toast={toast} />
            <button onClick={() => onNavigate('query')} className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer">
              <span>{hi ? 'स्टाफ़ से पूछें' : 'Ask Staff'}</span><Icon icon="lucide:message-circle" className="text-xs" />
            </button>
          </div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground pt-2">{hi ? 'और लेख' : 'More Articles'}</h3>
          {related.map(r => (
            <button key={r.id} onClick={() => openArticle(onNavigate, r.id)}
              className="w-full text-left bg-card border border-border rounded-2xl p-4 shadow-sm hover:border-primary/40 transition-all cursor-pointer">
              <p className="text-[10px] font-bold uppercase tracking-wider text-primary">{hi ? r.tagHi : r.tag}</p>
              <p className="text-sm font-heading font-bold text-foreground leading-tight mt-1">{hi ? r.titleHi : r.title}</p>
              <p className="text-[11px] text-muted-foreground mt-1">{r.author} • {hi ? r.whenHi : r.when} • {r.mins} {hi ? 'मिनट' : 'min'}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
