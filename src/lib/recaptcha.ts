type Recaptcha = {
  ready(callback: () => void): void;
  execute(key: string, options: { action: string }): Promise<string>;
};

let loading: Promise<Recaptcha> | undefined;
function load(key: string) {
  if (!loading) {
    loading = new Promise<Recaptcha>((resolve, reject) => {
      const script = document.createElement('script');
      const fail = () => {
        script.remove();
        loading = undefined;
        reject(new Error('Cannot load reCAPTCHA'));
      };
      script.async = true;
      script.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(key);
      script.onerror = fail;
      script.onload = () => {
        const api = (window as Window & { grecaptcha?: Recaptcha }).grecaptcha;
        if (!api) return fail();
        api.ready(() => resolve(api));
      };
      document.head.append(script);
    });
  }
  return loading;
}

// Load on first interaction and request a new token for every submission.
export function prepare(form: HTMLFormElement) {
  const key = form.querySelector<HTMLElement>('[data-recaptcha-key]')?.dataset.recaptchaKey;
  if (key) void load(key).catch(() => {});
}

export async function getToken(form: HTMLFormElement) {
  const {recaptchaKey, action} = form.querySelector<HTMLElement>('[data-recaptcha-key]')?.dataset ?? {};
  if (!recaptchaKey || !action) throw new Error('Missing reCAPTCHA settings');
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const token = await Promise.race([
      load(recaptchaKey).then(api => api.execute(recaptchaKey, {action})),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Verification timed out')), 12000);
      })
    ]);
    if (!token) throw new Error('Missing verification');
    return token;
  } finally {
    clearTimeout(timer);
  }
}
