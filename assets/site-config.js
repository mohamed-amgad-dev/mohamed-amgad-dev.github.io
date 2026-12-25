/**
 * الإعدادات المركزية للمنصة (Token Labs) وإصدار QuotaGuard الحالي.
 * تعديل أي قيمة هنا يحدّث جميع صفحات الموقع تلقائياً بدون إعادة بناء.
 */
window.SITE_CONFIG = {
  brandNameEn: "Token Labs",
  brandNameAr: "توكن لابز",
  brandTagline: "مختبر ومنصة المشاريع الرقمية المصرية",
  youtubeChannelName: "Token",
  youtubeUrl: "https://www.youtube.com/",
  telegramUrl: "https://t.me/Onlineprofit20",
  facebookUrl: "https://www.facebook.com/share/1FPDRa6N11/",
  contactEmail: "mohamed.amgad.dev@gmail.com",
  quotaguard: {
    name: "QuotaGuard",
    versionName: "1.8.2",
    versionCode: 11,
    sizeText: "7.6 MB",
    minAndroid: "Android 7.0 – 16",
    apkUrl: "https://github.com/mohamed-amgad-dev/QuotaGuard-Releases/releases/latest/download/QuotaGuard.apk",
    releasePageUrl: "https://github.com/mohamed-amgad-dev/QuotaGuard-Releases/releases/tag/v1.8.2",
    sha256: "bad0bb8d3f7e0997f7c4bfb051e955c2dfc0d9b28b97f04e5ab50ced1de60ca0",
    promoText: "عرض الإطلاق المبكر: جميع مزايا PRO مفتوحة مجاناً بالكامل لأوائل المستخدمين"
  }
};

(function initSite() {
  const savedTheme = localStorage.getItem("qg_web_theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (prefersLight ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", initialTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const cfg = window.SITE_CONFIG;

    // Bind central brand & release metadata
    document.querySelectorAll("[data-brand-en]").forEach((el) => {
      el.textContent = cfg.brandNameEn;
    });
    document.querySelectorAll("[data-qg-version]").forEach((el) => {
      el.textContent = "v" + cfg.quotaguard.versionName;
    });
    document.querySelectorAll("[data-qg-apk]").forEach((el) => {
      el.setAttribute("href", cfg.quotaguard.apkUrl);
    });
    document.querySelectorAll("[data-qg-sha]").forEach((el) => {
      el.textContent = cfg.quotaguard.sha256;
    });
    document.querySelectorAll("[data-promo-text]").forEach((el) => {
      el.textContent = cfg.quotaguard.promoText;
    });
    document.querySelectorAll("[data-telegram-url]").forEach((el) => {
      if (cfg.telegramUrl) el.setAttribute("href", cfg.telegramUrl);
    });
    document.querySelectorAll("[data-facebook-url]").forEach((el) => {
      if (cfg.facebookUrl) el.setAttribute("href", cfg.facebookUrl);
    });

    // Theme Toggle
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("qg_web_theme", next);
      });
    }

    // Copy SHA-256 button
    document.querySelectorAll("[data-copy-sha]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cfg.quotaguard.sha256);
          const original = btn.textContent;
          btn.textContent = "تم النسخ";
          setTimeout(() => {
            btn.textContent = original;
          }, 1800);
        } catch (_) {
          window.prompt("انسخ بصمة SHA-256:", cfg.quotaguard.sha256);
        }
      });
    });

    // Project submission form -> structured mailto draft (works statically on Spark plan)
    const submitForm = document.getElementById("submitProjectForm");
    if (submitForm) {
      submitForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(submitForm);
        const projectName = (formData.get("projectName") || "").toString().trim();
        const devName = (formData.get("devName") || "").toString().trim();
        const projectUrl = (formData.get("projectUrl") || "").toString().trim();
        const summary = (formData.get("summary") || "").toString().trim();

        const subject = encodeURIComponent(`[${cfg.brandNameEn}] طلب عرض مشروع مصري: ${projectName}`);
        const body = encodeURIComponent(
          `اسم المشروع: ${projectName}\n` +
          `اسم المطور / الفريق: ${devName}\n` +
          `رابط المشروع أو المستودع: ${projectUrl}\n\n` +
          `فكرة المشروع والمشكلة التي يحلها:\n${summary}\n`
        );
        window.location.href = `mailto:${cfg.contactEmail}?subject=${subject}&body=${body}`;
        const statusEl = document.getElementById("submitProjectStatus");
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = "تم تجهيز رسالة التقديم في تطبيق البريد لديك لإرسالها مباشرة لفريق المراجعة.";
        }
      });
    }

    // Account deletion form -> structured mailto draft
    const deleteForm = document.getElementById("deleteAccountForm");
    if (deleteForm) {
      deleteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(deleteForm);
        const email = (formData.get("accountEmail") || "").toString().trim();
        const reason = (formData.get("deleteScope") || "full").toString().trim();
        const notes = (formData.get("notes") || "").toString().trim();

        const subject = encodeURIComponent(`[QuotaGuard] طلب حذف الحساب والبيانات - ${email}`);
        const body = encodeURIComponent(
          `البريد الإلكتروني المسجل في QuotaGuard: ${email}\n` +
          `نطاق الحذف المطلوب: ${reason === "full" ? "حذف الحساب وكافة البيانات نهائياً" : "حذف سجلات المجموعات والاستهلاك فقط"}\n` +
          `ملاحظات إضافية: ${notes || "لا يوجد"}\n`
        );
        window.location.href = `mailto:${cfg.contactEmail}?subject=${subject}&body=${body}`;
        const statusEl = document.getElementById("deleteAccountStatus");
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = "تم تجهيز طلب الحذف الرسمي في بريدك الإلكتروني. يتم تنفيذ الحذف النهائي خلال 48 ساعة عمل.";
        }
      });
    }
  });
})();
