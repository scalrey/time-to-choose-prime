import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Loader2, ArrowLeft } from 'lucide-react';

import PageLayout from '@/components/PageLayout';
import PageHero from '@/components/PageHero';
import api from '@/lib/api';
import { useAppStore } from '@/stores/useAppStore';

const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, isAuthenticated, setUser } = useAppStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const devAdminEmail = (import.meta.env.VITE_DEV_ADMIN_EMAIL as string | undefined) ?? '';
  const devAdminPassword = (import.meta.env.VITE_DEV_ADMIN_PASSWORD as string | undefined) ?? '';
  const backendUrl =
    ((import.meta.env.VITE_BACKEND_URL as string | undefined) ?? '').replace(/\/$/, '') ||
    // If only VITE_API_URL is set (e.g. http://127.0.0.1:8000/api/v1), derive backend from it.
    (((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/api\/v1\/?$/, '') || '');

  const redirectByRole = (role: string | undefined) => {
    switch (role) {
      case 'admin':
        navigate('/admin');
        return;
      case 'staff':
        navigate('/staff');
        return;
      case 'client':
      default:
        navigate('/client');
        return;
    }
  };

  useEffect(() => {
    if (isAuthenticated && user?.role) {
      redirectByRole(user.role);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user?.role]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Dev shortcut (frontend-only). Useful when backend users are not seeded yet.
      if (devAdminEmail && devAdminPassword && email === devAdminEmail && password === devAdminPassword) {
        const nextUser = {
          id: 'dev-admin',
          name: 'Dev Admin',
          email,
          role: 'admin',
        };
        setUser(nextUser);
        redirectByRole('admin');
        return;
      }

      // Sanctum (SPA) typically requires a CSRF cookie before POST requests.
      await axios.get(`${backendUrl}/sanctum/csrf-cookie`, { withCredentials: true });

      await api.post('/auth/login', { email, password });
      const meRes = await api.get('/auth/me');

      // Try to normalize the shape (depends on backend response format).
      const payload = (meRes.data?.user ?? meRes.data?.data ?? meRes.data) as any;
      const nextUser = {
        id: String(payload?.id ?? ''),
        name: String(payload?.name ?? ''),
        email: String(payload?.email ?? email),
        role: String(payload?.role ?? 'client'),
      };

      setUser(nextUser);
      redirectByRole(nextUser.role);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        t('login.error_generic');
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-cream-warm border border-border/28 text-foreground px-3.5 py-[11px] text-xs rounded-sm outline-none focus:border-primary/50 transition-colors';
  const labelClass =
    'text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground';

  return (
    <PageLayout>
      <PageHero title={t('login.hero_title')} subtitle={t('login.hero_subtitle')} />

      <section className="px-5 md:px-11 py-12 md:py-16 bg-background">
        <div className="max-w-md mx-auto bg-card border border-border/28 p-6 md:p-10 animate-fade-in">
          <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-2">
            {t('login.title')}
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground mb-6 md:mb-8 leading-[1.7]">
            {t('login.subtitle')}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-[5px]">
              <label className={labelClass}>{t('login.email')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                autoComplete="email"
                required
              />
            </div>

            <div className="flex flex-col gap-[5px]">
              <label className={labelClass}>{t('login.password')}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="text-[11px] text-red-600 bg-red-500/10 border border-red-500/20 rounded-sm px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !email || !password}
              className="px-6 md:px-8 py-3 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm disabled:opacity-40 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : null}
              {t('login.button')}
            </button>

            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 md:px-8 py-3 bg-transparent text-gold-light border border-border/28 text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm flex items-center justify-center gap-2"
            >
              <ArrowLeft size={14} />
              {t('login.back_home')}
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
};

export default LoginPage;

