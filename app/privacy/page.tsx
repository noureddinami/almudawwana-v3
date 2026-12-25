import type { Metadata } from 'next'

const BASE_URL = 'https://modawana.app'
const CONTACT = 'contact@modawanamaroc.com'
const UPDATED = '25 ديسمبر 2026 / 25 décembre 2026'

export const metadata: Metadata = {
  title: 'سياسة الخصوصية',
  description: 'سياسة الخصوصية لموقع المدوّنة وتطبيق المدوّنة للهاتف: ما البيانات التي نجمعها وكيف نستخدمها وحقوقك.',
  alternates: { canonical: `${BASE_URL}/privacy` },
  openGraph: { title: 'سياسة الخصوصية | المدوّنة', url: `${BASE_URL}/privacy`, type: 'website', locale: 'ar_MA' },
}

export default function PrivacyPage() {
  return (
    <main dir="rtl" className="mx-auto max-w-3xl px-4 py-10 leading-8 text-slate-800">
      <h1 className="mb-2 text-3xl font-bold text-[#2152cc]">سياسة الخصوصية</h1>
      <p className="mb-8 text-sm text-slate-500">آخر تحديث: {UPDATED}</p>

      <p>
        يوفّر <strong>modawanamaroc</strong> («نحن») موقع <strong>المدوّنة</strong> (modawana.app) وتطبيق <strong>المدوّنة</strong> للهاتف،
        وهما موسوعة قانونية مغربية للاطلاع على النصوص القانونية والاجتهاد القضائي. نحترم خصوصيتك ونجمع أقل قدر ممكن من البيانات.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">1. لا حسابات ولا بيانات تعريفية</h2>
      <p>
        لا يتطلب التطبيق إنشاء حساب ولا نطلب منك اسمك الحقيقي أو بريدك الإلكتروني أو رقم هاتفك أو موقعك الجغرافي أو الوصول إلى جهات اتصالك أو ملفاتك.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">2. البيانات التي قد تُجمع</h2>
      <ul className="list-disc pe-6">
        <li>
          <strong>معرّف تثبيت مجهول</strong> يُنشأ عشوائياً على جهازك، ويُستعمل فقط للحد من إساءة الاستعمال (مثل عدد التعليقات في اليوم). لا يرتبط بهويتك.
        </li>
        <li>
          <strong>التعليقات والبلاغات</strong> التي ترسلها طوعاً (نص التعليق، الاسم المستعار إن أدخلته، سبب البلاغ). تُراجَع قبل النشر، فلا تُدخل معلومات شخصية فيها.
        </li>
        <li>
          <strong>بيانات الإعلانات</strong>: يعرض التطبيق إعلانات عبر <strong>Google AdMob</strong>، وقد تجمع Google معرّف الإعلانات في جهازك وعنوان IP وبيانات الاستخدام
          لعرض إعلانات وقياس أدائها. في بعض الدول (ومنها الاتحاد الأوروبي) نطلب موافقتك أولاً عبر نموذج موافقة، ويمكنك تغيير اختيارك في أي وقت من
          «المزيد ← خيارات الإعلانات والخصوصية».
        </li>
        <li>
          <strong>سجلات تقنية</strong> يولّدها الخادم عند المزامنة (عنوان IP، نوع الطلب، وقته) لأغراض الأمان وحسن سير الخدمة.
        </li>
      </ul>

      <h2 className="mt-8 mb-2 text-xl font-bold">3. العمل بدون إنترنت</h2>
      <p>
        يُنزّل التطبيق النصوص القانونية والقرارات القضائية على هاتفك مرة عند التشغيل الأول، ثم يُحدّثها تلقائياً مرة كل أسبوع. تبقى هذه المحتويات مخزّنة على جهازك
        ولا تُرسل منه أي بيانات خاصة بقراءتك أو بحثك.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">4. مشاركة البيانات</h2>
      <p>
        لا نبيع بياناتك. نشارك البيانات فقط مع مزوّدي الخدمة اللازمين لتشغيل الخدمة: <strong>Google AdMob</strong> للإعلانات
        (<a className="text-[#2152cc] underline" href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">كيف تستخدم Google البيانات</a>)،
        ومزوّدو الاستضافة وقواعد البيانات (Vercel وSupabase) لتخزين المحتوى والتعليقات والبلاغات.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">5. مدة الاحتفاظ</h2>
      <p>
        نحتفظ بالتعليقات المنشورة ما دامت مفيدة للقراء، وبالبلاغات إلى حين معالجتها. يمكنك طلب حذف تعليقك في أي وقت عبر مراسلتنا.
        يمكنك حذف المعرّف المجهول وكل البيانات المخزّنة محلياً بإلغاء تثبيت التطبيق.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">6. الأطفال</h2>
      <p>التطبيق موجّه للجمهور العام ولا يستهدف الأطفال دون 13 سنة، ولا نجمع عن علم بيانات منهم.</p>

      <h2 className="mt-8 mb-2 text-xl font-bold">7. حقوقك</h2>
      <p>
        طبقاً للقانون المغربي رقم 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، ولقوانين بلدك عند الاقتضاء، لك الحق في الولوج
        إلى معطياتك وتصحيحها وحذفها والاعتراض على معالجتها. للممارسة هذه الحقوق راسلنا على:{' '}
        <a className="text-[#2152cc] underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">8. إخلاء المسؤولية القانونية</h2>
      <p>
        المحتوى المعروض للاطلاع والمعلومة فقط، ولا يغني عن النسخة الرسمية المنشورة بالجريدة الرسمية، ولا يُعدّ استشارة قانونية.
      </p>

      <h2 className="mt-8 mb-2 text-xl font-bold">9. التعديلات</h2>
      <p>قد نحدّث هذه السياسة، وسيُنشر تاريخ آخر تحديث أعلى هذه الصفحة.</p>

      <hr className="my-10" />

      <section dir="ltr" lang="fr" className="text-left">
        <h2 className="mb-2 text-xl font-bold">Politique de confidentialité (résumé en français)</h2>
        <p className="mb-3">
          <strong>modawanamaroc</strong> publie le site Al-Mudawwana (modawana.app) et son application mobile : une encyclopédie juridique marocaine
          (textes de loi et jurisprudence). L&apos;application ne nécessite aucun compte et ne collecte ni nom, ni e-mail, ni localisation, ni contacts.
        </p>
        <ul className="list-disc ps-6 space-y-1">
          <li>Un identifiant d&apos;installation anonyme (aléatoire) sert uniquement à limiter les abus (ex. nombre de commentaires par jour).</li>
          <li>Les commentaires et signalements que vous envoyez volontairement sont modérés avant publication.</li>
          <li>Publicités via Google AdMob (identifiant publicitaire, adresse IP). Consentement demandé via le formulaire UMP là où la loi l&apos;exige ; modifiable dans « Plus → Options de publicité et confidentialité ».</li>
          <li>Les textes sont téléchargés sur l&apos;appareil (hors ligne) et synchronisés une fois par semaine ; votre lecture et vos recherches ne sont pas transmises.</li>
          <li>Aucune vente de données. Hébergement : Vercel, Supabase. Droits d&apos;accès, rectification, suppression (loi marocaine 09-08) : <a className="text-[#2152cc] underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>.</li>
          <li>Le contenu est fourni à titre informatif ; il ne remplace ni le Bulletin Officiel ni un conseil juridique.</li>
        </ul>
      </section>
    </main>
  )
}
