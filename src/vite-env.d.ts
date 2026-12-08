/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_JOBBADMIN_API_URL: string;
  readonly VITE_TURNSTILE_SITE_KEY?: string;
  readonly GEMINI_API_KEY?: string;
  readonly APP_URL?: string;
}

interface TurnstileRenderOptions {
  sitekey: string;
  callback: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

interface Window {
  turnstile?: {
    render: (element: HTMLElement, options: TurnstileRenderOptions) => string;
    reset: (widgetId: string) => void;
    remove: (widgetId: string) => void;
  };
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
