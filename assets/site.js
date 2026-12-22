/* EditManageShop website: language switch, lightbox, copy button.
   English lives in the HTML; this file swaps in Persian and back. */
(function () {
  'use strict';

  var STORAGE_KEY = 'editshop.site.lang';
  var EN_TITLE = 'EditManageShop — Shop, stock and invoice manager for Windows';

  var FA = {
    'skip': 'رفتن به محتوا',

    'nav.features': 'امکانات',
    'nav.screenshots': 'تصاویر',
    'nav.start': 'شروع کار',
    'nav.android': 'اندروید',
    'nav.faq': 'پرسش‌ها',
    'nav.download': 'دانلود',

    'banner.tag': 'جدید',
    'banner.text': 'نسخهٔ ۱٫۰٫۰ برای ویندوز — آفلاین، به انگلیسی و فارسی.',
    'banner.link': 'دریافت فایل ZIP',

    'side.status': 'آفلاین · نسخهٔ ۱٫۰٫۰',

    'hero.badge': 'نسخهٔ ویندوز · آفلاین · انگلیسی و فارسی',
    'hero.title': 'فروشگاه شما، در یک پنجره.',
    'hero.lead': 'کالاها، موجودی، مشتریان، تأمین‌کنندگان و فاکتورها، همه در یک برنامه. پیشنهاد خودکار هنگام تایپ، جمع فوری، فاکتور قابل چاپ و رابط کامل فارسی — بدون حساب کاربری و بدون نیاز به اینترنت.',
    'hero.cta': 'دانلود برای ویندوز',
    'hero.cta2': 'دیدن تصاویر',
    'hero.chip1': 'ویندوز ۱۰ و ۱۱ (۶۴ بیتی)',
    'hero.chip2': 'WebView2 از قبل هست',
    'hero.chip3': 'داده‌ها روی رایانهٔ شما',
    'hero.chip4': 'بدون حساب کاربری',
    'hero.shotAlt': 'صفحهٔ اصلی برنامه EditManageShop',
    'hero.sticker': 'ذخیره در shop.db',

    'features.eyebrow': 'همه‌چیز در یک جا',
    'features.title': 'کمتر تایپ کنید، بیشتر بفروشید.',
    'features.lead': 'کارهای روزمرهٔ فروشگاه — فاکتور، موجودی، مشتری و تأمین‌کننده — بدون صفحه‌های شلوغ و بدون قدم‌های اضافه.',
    'features.f1t': 'فاکتور و موجودی خودکار',
    'features.f1d': 'فاکتور فروش از موجودی کم می‌کند و فاکتور خرید به آن اضافه می‌کند. با ویرایش یا حذف فاکتور، موجودی به حالت قبل برمی‌گردد.',
    'features.f2t': 'ورود سریع داده',
    'features.f2d': 'با تایپ نام کالا، مشتری یا تأمین‌کننده، پیشنهادها باز می‌شوند. انتخاب مشتری شماره تلفن را پر می‌کند و انتخاب کالا قیمت را.',
    'features.f3t': 'کالاها و قیمت‌ها',
    'features.f3d': 'قیمت خرید و فروش، کد کالا، تأمین‌کننده، تاریخ تولید و انقضا و قیمت دلاری، همه در یک ردیف.',
    'features.f4t': 'مشتریان و تأمین‌کنندگان',
    'features.f4d': 'دفترچهٔ ساده و قابل جست‌وجو برای هر طرف حساب، همراه با شماره تماس.',
    'features.f5t': 'فاکتور آمادهٔ چاپ',
    'features.f5d': 'هر فاکتور را با یک کلیک چاپ کنید یا از پنجرهٔ چاپ ویندوز به‌صورت PDF ذخیره کنید.',
    'features.f6t': 'انگلیسی و فارسی',
    'features.f6d': 'کل رابط بین دو زبان جابه‌جا می‌شود؛ فارسی کاملاً راست‌به‌چپ است و انتخاب شما برای اجرای بعدی ذخیره می‌شود.',

    'stats.s1': 'حساب کاربری لازم است',
    'stats.s2': 'زبان‌ها: انگلیسی و فارسی',
    'stats.s3': 'آفلاین — داده‌ها روی رایانهٔ شما می‌ماند',
    'stats.s4': 'فایل برای پشتیبان‌گیری: shop.db',

    'closer.eyebrow': 'فاکتور و موجودی',
    'closer.title': 'موجودی، دنبالهٔ هر فاکتور.',
    'closer.lead': 'فاکتور فروش موجودی را کم می‌کند و فاکتور خرید آن را زیاد. اگر فاکتوری را ویرایش یا حذف کنید، تعداد قبلی به محصول برمی‌گردد؛ پس شمارش روی صفحه با قفسه می‌خواند.',
    'closer.b1': 'فروش از موجودی کم می‌کند، خرید به آن اضافه می‌کند.',
    'closer.b2': 'ویرایش یا حذف فاکتور، موجودی را برمی‌گرداند.',
    'closer.b3': 'انتخاب مشتری، شماره تلفن را پر می‌کند.',
    'closer.b4': 'چاپ فاکتور یا ذخیره به‌صورت PDF.',
    'closer.shotAlt': 'فاکتور فروش با فهرست پیشنهاد مشتری',

    'shots.eyebrow': 'نگاهی به برنامه',
    'shots.title': 'ساده، خوانا، آمادهٔ کار.',
    'shots.lead': 'تصاویر واقعی از نسخهٔ ویندوز؛ روی هر تصویر بزنید تا بزرگ‌تر ببینید.',
    'shots.s1t': 'صفحهٔ اصلی',
    'shots.s1d': 'دسترسی یک‌کلیکی به فاکتور، مشتری، کالا و تأمین‌کننده.',
    'shots.s1alt': 'صفحهٔ اصلی برنامه',
    'shots.s2t': 'فاکتور',
    'shots.s2d': 'فروش، خرید یا مشاهدهٔ فاکتورهای ذخیره‌شده.',
    'shots.s2alt': 'منوی فاکتور',
    'shots.s3t': 'پیشنهاد مشتری',
    'shots.s3d': 'با تایپ نام، مشتری را انتخاب کنید؛ شماره تلفن خودکار پر می‌شود.',
    'shots.s3alt': 'پیشنهاد مشتری در فاکتور فروش',
    'shots.s4t': 'فاکتورهای ذخیره‌شده',
    'shots.s4d': 'همهٔ فاکتورها با نوع، طرف حساب، تعداد اقلام و مبلغ کل.',
    'shots.s4alt': 'فهرست فاکتورهای ذخیره‌شده',
    'shots.s5t': 'تنظیمات',
    'shots.s5d': 'زبان برنامه را انتخاب کنید؛ فارسی کل رابط را راست‌به‌چپ می‌کند.',
    'shots.s5alt': 'تنظیمات زبان',
    'shots.s6t': 'رابط فارسی',
    'shots.s6d': 'همان برنامه، کاملاً فارسی و راست‌به‌چپ.',
    'shots.s6alt': 'صفحهٔ اصلی فارسی',

    'start.eyebrow': 'شروع در یک دقیقه',
    'start.title': 'بی‌نصب. آفلاین. مال خودتان.',
    'start.lead': 'فایل را دانلود کنید، از حالت فشرده خارج کنید و اجرا کنید. همین.',
    'start.step1t': 'دانلود و باز کردن',
    'start.step1d': 'فایل ZIP را دانلود و در یک پوشهٔ معمولی باز کنید.',
    'start.step2t': 'دوبار کلیک',
    'start.step2d': 'روی EditManageShop.exe دوبار کلیک کنید؛ پنجرهٔ برنامه باز می‌شود.',
    'start.step3t': 'شروع کار',
    'start.step3d': 'هر تغییر بلافاصله در shop.db ذخیره می‌شود. برای پشتیبان، همان فایل را کپی کنید.',

    'download.eyebrow': 'دانلود',
    'download.title': 'EditManageShop برای ویندوز',
    'download.lead': 'نسخهٔ ۱.۰.۰ برای ویندوز ۱۰ و ۱۱ (۶۴ بیتی). بدون نصب‌کننده و بدون حساب کاربری.',
    'download.cta': 'دانلود فایل ZIP',
    'download.size': '۴٫۶ مگابایت · فایل ZIP',
    'download.hashLabel': 'SHA-256 فایل ZIP',
    'download.hashNote': 'در صورت تمایل، پس از دانلود هش را مقایسه کنید.',
    'download.reqTitle': 'چه چیزی لازم دارید',
    'download.req1': 'ویندوز ۱۰ یا ۱۱، ۶۴ بیتی',
    'download.req2': 'Microsoft Edge WebView2 — در ویندوز ۱۰ و ۱۱ موجود است',
    'download.req3': 'یک پوشه که اجازهٔ نوشتن داشته باشد (مثلاً Documents)',
    'download.note1t': 'هشدار SmartScreen',
    'download.note1d': 'چون فایل امضای دیجیتال ندارد، ویندوز ممکن است هشدار بدهد. اگر آن را از همین صفحه گرفته‌اید، More info و سپس Run anyway را انتخاب کنید.',
    'download.note2t': 'داده‌های شما',
    'download.note2d': 'در فایل دانلود هیچ دادهٔ مشتری نیست. برنامه در اولین اجرا یک shop.db تازه با داده‌های نمونه می‌سازد.',
    'download.note3t': 'به‌روزرسانی',
    'download.note3d': 'فایل exe را با نسخهٔ تازه جایگزین کنید و shop.db را نگه دارید.',
    'download.sourceTitle': 'اجرای نسخهٔ وب',
    'download.sourceText': 'اگر Go دارید، همین برنامه در مرورگر هم اجرا می‌شود:',

    'android.eyebrow': 'همراه شما',
    'android.title': 'نسخهٔ اندروید، آفلاین.',
    'android.lead': 'همان کالاها، مشتریان، تأمین‌کنندگان، فاکتورها و قواعد موجودی، با رابط انگلیسی و فارسی. بدون نیاز به سرور.',
    'android.buildTitle': 'ساخت APK',
    'android.buildText': 'در پوشهٔ android این دستور را اجرا کنید:',
    'android.buildPath': 'فایل APK در این مسیر ساخته می‌شود:',
    'android.note': 'نسخهٔ اندروید مستقل است و به سرور Go نیاز ندارد.',

    'faq.eyebrow': 'پرسش‌های پرتکرار',
    'faq.title': 'چیزهایی که ممکن است بپرسید.',
    'faq.q1': 'برنامه واقعاً آفلاین است؟',
    'faq.a1': 'بله. نسخهٔ ویندوز صفحه‌هایش را فقط برای خودِ همین رایانه روی 127.0.0.1 ارائه می‌دهد و هیچ داده‌ای به اینترنت فرستاده نمی‌شود.',
    'faq.q2': 'داده‌هایم کجا ذخیره می‌شود؟',
    'faq.a2': 'در فایل shop.db، کنار EditManageShop.exe. برای پشتیبان‌گیری، پس از بستن برنامه همین فایل را کپی کنید. برای انتقال به رایانهٔ دیگر، کل پوشه را با هم ببرید.',
    'faq.q3': 'چرا ویندوز هشدار SmartScreen می‌دهد؟',
    'faq.a3': 'فایل با امضای دیجیتال منتشر نشده است. اگر آن را از همین صفحه دانلود کرده‌اید، More info و سپس Run anyway را بزنید. می‌توانید هش SHA-256 را هم بررسی کنید.',
    'faq.q4': 'آیا باید چیزی نصب کنم؟',
    'faq.a4': 'نه. فایل ZIP را باز کنید و exe را اجرا کنید. تنها پیش‌نیاز WebView2 است که در ویندوز ۱۰ و ۱۱ وجود دارد.',
    'faq.q5': 'روی مک یا لینوکس کار می‌کند؟',
    'faq.a5': 'نسخهٔ آمادهٔ این صفحه برای ویندوز است. نسخهٔ وب با Go روی هر سیستمی که Go دارد اجرا می‌شود و نسخهٔ اندروید برای گوشی است.',
    'faq.q6': 'فارسی را چطور فعال کنم؟',
    'faq.a6': 'در برنامه به تنظیمات بروید و فارسی را انتخاب کنید. کل رابط راست‌به‌چپ می‌شود و انتخاب شما برای اجراهای بعدی می‌ماند.',
    'faq.q7': 'اگر فایل shop.db را پاک کنم چه می‌شود؟',
    'faq.a7': 'برنامه در اجرای بعدی یک پایگاه‌دادهٔ تازه با داده‌های نمونه می‌سازد؛ اطلاعات قبلی بازنمی‌گردد.',
    'faq.q8': 'می‌توانم فاکتور را چاپ کنم؟',
    'faq.a8': 'بله. در فرم فاکتور دکمهٔ چاپ را بزنید تا پنجرهٔ چاپ ویندوز باز شود؛ از آنجا می‌توانید چاپ کنید یا PDF بسازید.',

    'footer.tagline': 'مدیریت سادهٔ فروشگاه، آفلاین و روی ویندوز.',
    'footer.linksTitle': 'میان‌برها',
    'footer.aboutTitle': 'درباره',
    'footer.emailLabel': 'ایمیل:',
    'footer.phoneLabel': 'تلفن:',
    'footer.messengersLabel': 'واتس‌اپ، تلگرام:',
    'footer.websiteLabel': 'وب‌سایت نرم‌افزار:',
    'footer.built': 'با Go و WebView2 ساخته شده است.',
    'footer.disclaimer': 'Windows علامت تجاری شرکت مایکروسافت است. این برنامه به مایکروسافت وابسته نیست.',
    'footer.copyright': '© ۲۰۲۶ EditManageShop. همهٔ حقوق محفوظ است.',
    'footer.made': 'برای فروشندگان ساخته شده.',

    'lightbox.close': 'بستن',
    'misc.copy': 'کپی',
    'misc.copied': 'کپی شد',
    'meta.title': 'EditManageShop — مدیریت فروشگاه، موجودی و فاکتور برای ویندوز'
  };

  var nodes = Array.prototype.slice.call(
    document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-alt], [data-i18n-label]')
  );
  var langToggle = document.getElementById('langToggle');
  var lang = 'en';

  function translate(el, kind, key, attr) {
    if (kind === 'text') {
      if (!('en' in el.dataset)) el.dataset.en = el.textContent;
      el.textContent = lang === 'fa' ? (FA[key] || el.dataset.en) : el.dataset.en;
    } else if (kind === 'html') {
      if (!('enHtml' in el.dataset)) el.dataset.enHtml = el.innerHTML;
      el.innerHTML = lang === 'fa' ? (FA[key] || el.dataset.enHtml) : el.dataset.enHtml;
    } else if (kind === 'alt') {
      if (!('enAlt' in el.dataset)) el.dataset.enAlt = el.alt;
      el.alt = lang === 'fa' ? (FA[key] || el.dataset.enAlt) : el.dataset.enAlt;
    } else if (kind === 'label') {
      if (!('enLabel' in el.dataset)) el.dataset.enLabel = el.getAttribute(attr) || '';
      el.setAttribute(attr, lang === 'fa' ? (FA[key] || el.dataset.enLabel) : el.dataset.enLabel);
    }
  }

  function apply(next, persist) {
    lang = next === 'fa' ? 'fa' : 'en';
    var isFa = lang === 'fa';

    document.documentElement.lang = lang;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';

    nodes.forEach(function (el) {
      if (el.dataset.i18n) translate(el, 'text', el.dataset.i18n);
      if (el.dataset.i18nHtml) translate(el, 'html', el.dataset.i18nHtml);
      if (el.dataset.i18nAlt) translate(el, 'alt', el.dataset.i18nAlt);
      if (el.dataset.i18nLabel) translate(el, 'label', el.dataset.i18nLabel, 'aria-label');
    });

    if (langToggle) {
      langToggle.textContent = isFa ? 'English' : 'فارسی';
      langToggle.lang = isFa ? 'en' : 'fa';
      langToggle.setAttribute(
        'aria-label',
        isFa ? 'Show the site in English' : 'نمایش سایت به فارسی'
      );
    }

    document.title = isFa ? FA['meta.title'] : EN_TITLE;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (error) {
        /* storage can be disabled; the toggle still works for this visit */
      }
    }
  }

  function storedLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'fa' ? 'fa' : 'en';
    } catch (error) {
      return 'en';
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      apply(lang === 'fa' ? 'en' : 'fa', true);
    });
  }

  apply(storedLanguage(), false);

  /* Lightbox */
  var dialog = document.getElementById('lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    var dialogImage = document.getElementById('lightboxImage');
    var dialogCaption = document.getElementById('lightboxCaption');

    Array.prototype.forEach.call(document.querySelectorAll('.shot'), function (button) {
      button.addEventListener('click', function () {
        var thumb = button.querySelector('img');
        var title = button.querySelector('b');
        var description = button.querySelector('.shot-caption span');
        var parts = [];

        if (title) parts.push(title.textContent);
        if (description) parts.push(description.textContent);

        dialogImage.src = button.dataset.full || thumb.src;
        dialogImage.alt = thumb.alt;
        dialogCaption.textContent = parts.join(' — ');

        dialog.showModal();
      });
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  /* Copy the SHA-256 hash */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (button) {
    var timer = null;

    button.addEventListener('click', function () {
      var target = document.querySelector(button.dataset.copy);
      var text = target ? target.textContent.trim() : '';
      if (!text) return;

      function done() {
        button.textContent = lang === 'fa' ? FA['misc.copied'] : 'Copied';
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          button.textContent = lang === 'fa' ? FA['misc.copy'] : 'Copy';
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          copyFallback(text, done);
        });
      } else {
        copyFallback(text, done);
      }
    });
  });

  function copyFallback(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      done();
    } catch (error) {
      /* nothing else to try */
    }
    document.body.removeChild(area);
  }
})();
