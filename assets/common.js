/* Amaan front end: shared helpers. No build step; plain browser JavaScript. */
(function () {
  const C = window.AMAAN_CONFIG || {};

  // ---------------------------------------------------------------- language
  const T = {
    ar: {
      nav_check: "افحص موقعك", nav_pricing: "الأسعار", nav_faq: "أسئلة", nav_login: "دخول", nav_dashboard: "لوحتي", nav_logout: "خروج",
      lang_other: "English",
      hero_title: "هل موقعك وبريدك آمنان؟ اعرف خلال 20 ثانية.",
      hero_lead: "أمان يفحص شهادة موقعك، وإعدادات الحماية، وسجلات بريدك التي تمنع انتحال اسمك، ثم يرسل لك تقريرًا شهريًا بالعربية وتنبيهًا قبل انتهاء الشهادة.",
      check_placeholder: "اكتب نطاق موقعك، مثل clinic.om",
      check_btn: "افحص مجانًا",
      check_note: "فحص مجاني دون تسجيل. نقرأ المعلومات العامة فقط التي يراها أي متصفح.",
      checking: "جاري الفحص…",
      score: "الدرجة",
      summary: (f, w, p) => `${f} تحتاج إصلاحًا، ${w} تنبيهات، ${p} سليمة`,
      cert_until: (d) => `الشهادة صالحة حتى ${d}`,
      cta_title: "لا تنتظر حتى ينتهي موقعك فجأة",
      cta_body: "اشترك ليصلك هذا التقرير كل شهر، وتنبيه قبل انتهاء الشهادة بـ 30 و14 و7 أيام.",
      cta_btn: "ابدأ المراقبة الشهرية",
      s_pass: "سليم", s_warn: "تنبيه", s_fail: "يحتاج إصلاح", s_info: "معلومة", s_na: "غير متاح",
      err_invalid: "اكتب اسم نطاق صحيحًا، مثل example.om",
      err_blocked: "هذا النوع من النطاقات غير مدعوم في أمان.",
      err_private: "هذا النطاق يشير إلى عنوان داخلي، فلا يمكن فحصه.",
      err_rate_limited: "وصلت للحد المسموح من الفحوصات الآن. حاول بعد قليل.",
      err_server: "حدث خطأ غير متوقع. حاول مرة أخرى.",
      err_network: "تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مرة أخرى.",
      err_not_configured: "الموقع لم يُربط بقاعدة البيانات بعد (config.js).",
      how_title: "ماذا نفحص؟",
      how_1t: "شهادة الأمان", how_1: "صلاحيتها، وتاريخ انتهائها، والتحويل التلقائي إلى https.",
      how_2t: "حماية البريد", how_2: "سجلات SPF وDMARC وDKIM التي تمنع إرسال رسائل مزوّرة باسمك لعملائك.",
      how_3t: "إعدادات المتصفح", how_3: "ترويسات الحماية مثل HSTS وCSP، وإخفاء إصدارات برامج الخادم.",
      how_4t: "الخصوصية", how_4: "وجود صفحة «سياسة الخصوصية» بالعربية لعملائك.",
      pricing_title: "الأسعار", per_month: "ر.ع / شهريًا", yearly_note: "ادفع سنة واحصل على شهرين مجانًا.",
      choose: "اختر الخطة",
      faq_title: "أسئلة شائعة",
      faq_q1: "هل تخترقون موقعي أو تجربون كلمات المرور؟", faq_a1: "لا. نقرأ فقط ما هو منشور للعامة: الشهادة، والترويسات، وسجلات DNS، والصفحة الرئيسية. لا نجرب أي دخول ولا نفحص منافذ الخادم.",
      faq_q2: "كيف أدفع؟", faq_a2: "بالتحويل البنكي داخل عُمان. بعد التحويل تضغط «حوّلت المبلغ» ونفعّل اشتراكك خلال يوم عمل.",
      faq_q3: "أنا مصمم مواقع، هل يناسبني؟", faq_a3: "نعم، خطة الشركاء تغطي حتى 25 موقعًا لعملائك، وترسل لهم التقرير باسم خدمتك.",
      faq_q4: "هل التقرير يغني عن فحص أمني كامل؟", faq_a4: "لا. هو فحص شهري للأساسيات العامة التي تسبب أكثر المشاكل شيوعًا. للأنظمة الحساسة اطلب فحصًا متخصصًا.",
      footer_public: "نفحص المعلومات العامة فقط.", terms: "الشروط", privacy: "الخصوصية",
      login_title: "الدخول أو إنشاء حساب", login_email: "بريدك الإلكتروني", login_send: "أرسل رمز الدخول",
      login_code: "رمز الدخول من بريدك (6 أرقام)", login_verify: "دخول", login_sent: "أرسلنا رمز الدخول إلى بريدك. افتح الرسالة واكتب الرمز هنا، أو اضغط الرابط فيها.",
      login_agree: "بالدخول أنت توافق على الشروط وسياسة الخصوصية.", login_bad_code: "الرمز غير صحيح أو انتهت صلاحيته.", login_wait: "انتظر دقيقة ثم أعد الإرسال.",
      dash_title: "لوحة التحكم", plan: "الخطة", plan_none: "بدون اشتراك", plan_active_until: (d) => `فعّال حتى ${d}`, plan_expired: "منتهي",
      domains: "النطاقات", add_domain: "أضف نطاقًا", add: "إضافة", last_scan: "آخر فحص", never: "لم يُفحص بعد", scan_now: "افحص الآن", del: "حذف", view: "التفاصيل",
      del_confirm: "حذف هذا النطاق وكل تقاريره؟", domain_limit: (n) => `خطتك الحالية تسمح بـ ${n} نطاق. رقِّ خطتك لإضافة المزيد.`,
      profile: "بياناتي", full_name: "الاسم", company: "الجهة أو النشاط", phone: "الهاتف", report_lang: "لغة التقارير", save: "حفظ", saved: "تم الحفظ",
      upgrade: "الاشتراك أو التجديد", months: "المدة", m1: "شهر", m3: "3 أشهر", m6: "6 أشهر", m12: "سنة (شهران مجانًا)",
      pay_total: "المبلغ", pay_how: "حوّل المبلغ إلى الحساب التالي واكتب رقم المرجع في وصف التحويل:",
      pay_ref: "رقم المرجع", pay_note: "ملاحظة (اختياري، مثل اسم المحوِّل)", pay_done: "حوّلت المبلغ",
      pay_sent: "استلمنا طلبك. سنفعّل الاشتراك بعد التأكد من التحويل، عادة خلال يوم عمل.",
      pay_pending: "طلبات قيد المراجعة", st_pending: "قيد المراجعة", st_approved: "مقبول", st_rejected: "مرفوض",
      print: "طباعة أو حفظ PDF", close: "إغلاق", admin: "الإدارة",
      no_plan_hint: "بدون اشتراك تقدر تضيف نطاقًا واحدًا وتفحصه يدويًا. التقرير الشهري والتنبيهات للمشتركين.",
    },
    en: {
      nav_check: "Check your site", nav_pricing: "Pricing", nav_faq: "FAQ", nav_login: "Sign in", nav_dashboard: "Dashboard", nav_logout: "Sign out",
      lang_other: "العربية",
      hero_title: "Are your website and e-mail safe? Find out in 20 seconds.",
      hero_lead: "Amaan checks your certificate, security settings and the e-mail records that stop people faking your name, then sends a monthly report and a warning before your certificate expires.",
      check_placeholder: "Type your domain, e.g. clinic.om",
      check_btn: "Check for free",
      check_note: "Free, no sign-up. We only read public information any browser can see.",
      checking: "Checking…",
      score: "Score",
      summary: (f, w, p) => `${f} need fixing, ${w} warnings, ${p} OK`,
      cert_until: (d) => `Certificate valid until ${d}`,
      cta_title: "Don't wait for your site to break",
      cta_body: "Subscribe to get this report every month, plus alerts 30, 14 and 7 days before the certificate expires.",
      cta_btn: "Start monthly monitoring",
      s_pass: "OK", s_warn: "Warning", s_fail: "Fix needed", s_info: "Info", s_na: "N/A",
      err_invalid: "Type a valid domain, like example.om",
      err_blocked: "This kind of domain is not supported by Amaan.",
      err_private: "This domain points to an internal address, so it can't be checked.",
      err_rate_limited: "You've reached the check limit for now. Try again a bit later.",
      err_server: "Something went wrong. Please try again.",
      err_network: "Could not reach the server. Check your connection and try again.",
      err_not_configured: "The site is not connected to its database yet (config.js).",
      how_title: "What we check",
      how_1t: "Certificate", how_1: "Validity, expiry date and automatic redirect to https.",
      how_2t: "E-mail protection", how_2: "SPF, DMARC and DKIM records that stop forged mail in your name.",
      how_3t: "Browser settings", how_3: "Security headers like HSTS and CSP, and hidden server versions.",
      how_4t: "Privacy", how_4: "An Arabic privacy policy page for your customers.",
      pricing_title: "Pricing", per_month: "OMR / month", yearly_note: "Pay yearly and get two months free.",
      choose: "Choose plan",
      faq_title: "Questions",
      faq_q1: "Do you hack my site or try passwords?", faq_a1: "No. We only read what is public: the certificate, headers, DNS records and homepage. No logins, no port scans.",
      faq_q2: "How do I pay?", faq_a2: "By bank transfer in Oman. After transferring, press \"I've transferred\" and we activate your plan within one working day.",
      faq_q3: "I'm a web designer. Is this for me?", faq_a3: "Yes. The Partner plan covers up to 25 client sites and gives you ready reports to forward.",
      faq_q4: "Does this replace a full security test?", faq_a4: "No. It's a monthly check of the public basics behind the most common problems. Sensitive systems need a specialist test.",
      footer_public: "We only check public information.", terms: "Terms", privacy: "Privacy",
      login_title: "Sign in or create an account", login_email: "Your e-mail", login_send: "Send sign-in code",
      login_code: "Code from your e-mail (6 digits)", login_verify: "Sign in", login_sent: "We e-mailed you a sign-in code. Type it here, or press the link in the e-mail.",
      login_agree: "By signing in you accept the Terms and Privacy Policy.", login_bad_code: "That code is wrong or has expired.", login_wait: "Wait a minute, then send again.",
      dash_title: "Dashboard", plan: "Plan", plan_none: "No plan", plan_active_until: (d) => `Active until ${d}`, plan_expired: "Expired",
      domains: "Domains", add_domain: "Add a domain", add: "Add", last_scan: "Last check", never: "Not checked yet", scan_now: "Check now", del: "Delete", view: "Details",
      del_confirm: "Delete this domain and all its reports?", domain_limit: (n) => `Your current plan allows ${n} domain(s). Upgrade to add more.`,
      profile: "My details", full_name: "Name", company: "Business", phone: "Phone", report_lang: "Report language", save: "Save", saved: "Saved",
      upgrade: "Subscribe or renew", months: "Length", m1: "1 month", m3: "3 months", m6: "6 months", m12: "1 year (2 months free)",
      pay_total: "Amount", pay_how: "Transfer the amount to this account and put the reference in the transfer description:",
      pay_ref: "Reference", pay_note: "Note (optional, e.g. sender's name)", pay_done: "I've transferred",
      pay_sent: "Got it. We'll activate your plan once the transfer arrives, usually within one working day.",
      pay_pending: "Requests under review", st_pending: "Under review", st_approved: "Approved", st_rejected: "Rejected",
      print: "Print or save PDF", close: "Close", admin: "Admin",
      no_plan_hint: "Without a plan you can add one domain and check it by hand. Monthly reports and alerts are for subscribers.",
    },
  };

  const lang = () => localStorage.getItem("amaan_lang") || "ar";
  const t = (k, ...a) => { const v = (T[lang()] || T.ar)[k] ?? T.ar[k] ?? k; return typeof v === "function" ? v(...a) : v; };

  function applyLang() {
    const l = lang();
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-lang]").forEach((el) => { el.classList.toggle("hidden", el.dataset.lang !== l); });
  }
  function toggleLang() { localStorage.setItem("amaan_lang", lang() === "ar" ? "en" : "ar"); applyLang(); document.dispatchEvent(new Event("amaan:lang")); }

  // ---------------------------------------------------------------- supabase
  const configured = C.SUPABASE_URL && !/YOUR-PROJECT-REF/.test(C.SUPABASE_URL) && C.SUPABASE_ANON_KEY && !/YOUR-ANON/.test(C.SUPABASE_ANON_KEY);
  const sb = configured && window.supabase ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY) : null;

  async function callScan(body) {
    if (!configured) throw new Error("not_configured");
    const { data } = sb ? await sb.auth.getSession() : { data: {} };
    const token = data?.session?.access_token || C.SUPABASE_ANON_KEY;
    let res;
    try {
      res = await fetch(`${C.SUPABASE_URL}/functions/v1/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: C.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
      });
    } catch { throw new Error("network"); }
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(j.error || "server");
    return j.result;
  }

  function errText(e) { const k = "err_" + (e?.message || "server"); return T.ar[k] ? t(k) : t("err_server"); }

  // ---------------------------------------------------------------- rendering
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const RANK = { fail: 0, warn: 1, pass: 2, info: 3, na: 4 };

  function renderResult(r) {
    const l = lang();
    const n = (s) => r.checks.filter((c) => c.status === s).length;
    const rows = [...r.checks].sort((a, b) => RANK[a.status] - RANK[b.status]).map((c) => `
      <div class="chk">
        <div><span class="pill ${c.status}">${esc(t("s_" + c.status))}</span></div>
        <div>
          <div class="t">${esc(l === "ar" ? c.title_ar : c.title_en)}</div>
          <div class="muted">${esc(l === "ar" ? c.detail_ar : c.detail_en)}</div>
          ${(l === "ar" ? c.fix_ar : c.fix_en) ? `<div class="fix">${esc(l === "ar" ? c.fix_ar : c.fix_en)}</div>` : ""}
        </div>
      </div>`).join("");
    return `<div class="card">
      <div class="result-head">
        <div class="grade ${esc(r.grade)}">${esc(r.grade)}</div>
        <div>
          <div style="font-size:20px;font-weight:700;direction:ltr;text-align:start">${esc(r.domain)}</div>
          <div class="muted">${esc(t("score"))} ${r.score}/100 · ${esc(t("summary", n("fail"), n("warn"), n("pass")))}</div>
          ${r.cert_expires_at ? `<div class="muted">${esc(t("cert_until", r.cert_expires_at.slice(0, 10)))}</div>` : ""}
        </div>
      </div>
      <div class="checks">${rows}</div>
    </div>`;
  }

  function header(active) {
    const el = document.getElementById("top");
    if (!el) return;
    el.innerHTML = `<div class="wrap">
      <a class="logo" href="index.html"><span class="shield">✓</span><span data-lang="ar">أمان</span><span data-lang="en">Amaan</span></a>
      <nav class="links">
        <a class="hide-sm" href="index.html#check" data-i18n="nav_check"></a>
        <a class="hide-sm" href="index.html#pricing" data-i18n="nav_pricing"></a>
        <a id="nav-account" class="btn small ghost" href="login.html" data-i18n="nav_login"></a>
        <a id="nav-logout" class="hidden" href="#" data-i18n="nav_logout"></a>
        <a href="#" id="lang-toggle" data-i18n="lang_other"></a>
      </nav></div>`;
    document.getElementById("lang-toggle").onclick = (e) => { e.preventDefault(); toggleLang(); };
    if (sb) sb.auth.getSession().then(({ data }) => {
      if (data.session) {
        const a = document.getElementById("nav-account");
        a.href = "app.html"; a.dataset.i18n = "nav_dashboard"; a.textContent = t("nav_dashboard");
        const lo = document.getElementById("nav-logout");
        lo.classList.remove("hidden");
        lo.onclick = async (e) => { e.preventDefault(); await sb.auth.signOut(); location.href = "index.html"; };
      }
    });
  }

  function footer() {
    const el = document.getElementById("bottom");
    if (!el) return;
    const wa = C.WHATSAPP ? ` · <a href="https://wa.me/${encodeURIComponent(C.WHATSAPP)}" rel="noopener">WhatsApp</a>` : "";
    const mail = C.CONTACT_EMAIL ? ` · <a href="mailto:${esc(C.CONTACT_EMAIL)}">${esc(C.CONTACT_EMAIL)}</a>` : "";
    el.innerHTML = `<div class="wrap">
      <div><span data-lang="ar">${esc(C.COMPANY_AR || "")}</span><span data-lang="en">${esc(C.COMPANY_EN || "")}</span> · <span data-i18n="footer_public"></span></div>
      <div><a href="terms.html" data-i18n="terms"></a> · <a href="privacy.html" data-i18n="privacy"></a>${wa}${mail}</div>
    </div>`;
  }

  window.Amaan = { C, T, t, lang, applyLang, toggleLang, sb, configured, callScan, errText, esc, renderResult, header, footer };
  document.addEventListener("DOMContentLoaded", () => { header(); footer(); applyLang(); });
})();
