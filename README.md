# متجر ذات النقاب

موقع المتجر: سلة وطلب على واتساب، وصفحة تعديل بباسورد على `/admin`. شغال على خطة Cloudflare المجانية (Worker وقاعدة بيانات D1).

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/moustafaSaed/zatuAlniqap163/tree/cloudflare-store)

- `public/`: التصميم والصور وكود الصفحة.
- `src/index.js`: السيرفر، والدخول، والحفظ.
- `src/default-data.json`: المنتجات أول مرة بس. بعد أول زيارة، المنتجات والأسعار في قاعدة البيانات وبتتعدّل من `/admin`.
- الباسورد هو السر `ADMIN_PASSWORD` في إعدادات الـ Worker (٨ حروف على الأقل). تغييره بيخرّج كل اللي داخلين.
- التجربة: `npm install && npm test`
