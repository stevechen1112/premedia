import { useEffect, useState } from 'react';
import { api } from '../api';

function Section({ title, children }) {
  return (
    <fieldset style={{ border: '1px solid #eee', padding: 16, marginBottom: 24 }}>
      <legend style={{ fontWeight: 700 }}>{title}</legend>
      <div className="form-grid">{children}</div>
    </fieldset>
  );
}

function Field({ label, value, onChange, rows }) {
  return (
    <label>
      {label}
      {rows ? (
        <textarea rows={rows} value={value || ''} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value || ''} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

export default function SiteContent() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getSiteContent().then((res) => setForm(res.data));
  }, []);

  const set = (section, key, value) => {
    setForm((f) => ({ ...f, [section]: { ...f[section], [key]: value } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.updateSiteContent(form);
      setMessage('已儲存');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <p className="muted">載入中...</p>;

  return (
    <>
      <div className="admin-header"><h2>前台文案</h2></div>
      <div className="card">
        <p className="muted">管理全站品牌文字、頁面標題、Sidebar 文案等（圖片仍於各模組或網站設定管理）</p>
        {message && (
          <div className="error" style={{ background: message === '已儲存' ? '#dcfce7' : undefined, color: message === '已儲存' ? '#166534' : undefined }}>
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <Section title="品牌 / SEO">
            <Field label="Logo 主文字" value={form.brand.logoPrimary} onChange={(v) => set('brand', 'logoPrimary', v)} />
            <Field label="Logo 副文字" value={form.brand.logoSecondary} onChange={(v) => set('brand', 'logoSecondary', v)} />
            <Field label="網站名稱" value={form.brand.siteName} onChange={(v) => set('brand', 'siteName', v)} />
            <Field label="Footer 描述" value={form.brand.footerDescription} onChange={(v) => set('brand', 'footerDescription', v)} rows={3} />
            <Field label="Footer 標語" value={form.brand.footerTagline} onChange={(v) => set('brand', 'footerTagline', v)} />
            <Field label="Meta 標題" value={form.brand.metaTitle} onChange={(v) => set('brand', 'metaTitle', v)} />
            <Field label="Meta 描述" value={form.brand.metaDescription} onChange={(v) => set('brand', 'metaDescription', v)} rows={2} />
            <Field label="文章標題後綴" value={form.brand.articleTitleSuffix} onChange={(v) => set('brand', 'articleTitleSuffix', v)} />
          </Section>

          <Section title="導覽列">
            <Field label="AI 新動態" value={form.navigation.aiNews} onChange={(v) => set('navigation', 'aiNews', v)} />
            <Field label="影音專欄" value={form.navigation.videos} onChange={(v) => set('navigation', 'videos', v)} />
            <Field label="解決方案" value={form.navigation.solutions} onChange={(v) => set('navigation', 'solutions', v)} />
            <Field label="AI 課程" value={form.navigation.courses} onChange={(v) => set('navigation', 'courses', v)} />
            <Field label="關於我們" value={form.navigation.about} onChange={(v) => set('navigation', 'about', v)} />
          </Section>

          <Section title="Footer">
            <Field label="群組：AI 新動態" value={form.footer.groupAiNews} onChange={(v) => set('footer', 'groupAiNews', v)} />
            <Field label="群組：服務" value={form.footer.groupServices} onChange={(v) => set('footer', 'groupServices', v)} />
            <Field label="群組：關於" value={form.footer.groupAbout} onChange={(v) => set('footer', 'groupAbout', v)} />
            <Field label="連結：影音專欄" value={form.footer.linkVideos} onChange={(v) => set('footer', 'linkVideos', v)} />
            <Field label="連結：AI 課程" value={form.footer.linkCourses} onChange={(v) => set('footer', 'linkCourses', v)} />
            <Field label="連結：解決方案" value={form.footer.linkSolutions} onChange={(v) => set('footer', 'linkSolutions', v)} />
            <Field label="連結：關於我們" value={form.footer.linkAbout} onChange={(v) => set('footer', 'linkAbout', v)} />
            <Field label="連結：聯絡我們" value={form.footer.linkContact} onChange={(v) => set('footer', 'linkContact', v)} />
            <Field label="連結：隱私權政策" value={form.footer.linkPrivacy} onChange={(v) => set('footer', 'linkPrivacy', v)} />
          </Section>

          <Section title="首頁">
            <Field label="精選徽章 FEATURED" value={form.home.featuredBadge} onChange={(v) => set('home', 'featuredBadge', v)} />
            <Field label="最新內容標題" value={form.home.latestTitle} onChange={(v) => set('home', 'latestTitle', v)} />
            <Field label="影音區塊標題" value={form.home.videoSectionTitle} onChange={(v) => set('home', 'videoSectionTitle', v)} />
            <Field label="AI 聊天區塊標題" value={form.home.chatSectionTitle} onChange={(v) => set('home', 'chatSectionTitle', v)} />
            <Field label="AI 聊天分類 slug" value={form.home.chatCategorySlug} onChange={(v) => set('home', 'chatCategorySlug', v)} />
            <Field label="課程區塊標題" value={form.home.courseSectionTitle} onChange={(v) => set('home', 'courseSectionTitle', v)} />
            <Field label="課程區塊連結文字" value={form.home.courseSectionLink} onChange={(v) => set('home', 'courseSectionLink', v)} />
            <Field label="方案區塊標題" value={form.home.solutionSectionTitle} onChange={(v) => set('home', 'solutionSectionTitle', v)} />
            <Field label="區塊「查看全部」" value={form.home.sectionLinkText} onChange={(v) => set('home', 'sectionLinkText', v)} />
          </Section>

          <Section title="課程頁">
            <Field label="Hero 標籤" value={form.coursesPage.heroLabel} onChange={(v) => set('coursesPage', 'heroLabel', v)} />
            <Field label="Hero 標題" value={form.coursesPage.heroTitle} onChange={(v) => set('coursesPage', 'heroTitle', v)} />
            <Field label="Hero 描述" value={form.coursesPage.heroDescription} onChange={(v) => set('coursesPage', 'heroDescription', v)} rows={3} />
            <Field label="Curriculum 標籤" value={form.coursesPage.curriculumLabel} onChange={(v) => set('coursesPage', 'curriculumLabel', v)} />
            <Field label="Curriculum 標題" value={form.coursesPage.curriculumTitle} onChange={(v) => set('coursesPage', 'curriculumTitle', v)} />
            <Field label="Services 標籤" value={form.coursesPage.servicesLabel} onChange={(v) => set('coursesPage', 'servicesLabel', v)} />
            <Field label="Services 標題" value={form.coursesPage.servicesTitle} onChange={(v) => set('coursesPage', 'servicesTitle', v)} />
            <Field label="Services 描述" value={form.coursesPage.servicesDescription} onChange={(v) => set('coursesPage', 'servicesDescription', v)} rows={3} />
          </Section>

          <Section title="影音 / 方案 / AI 新動態頁">
            <Field label="影音 Hero 標籤" value={form.videosPage.heroLabel} onChange={(v) => set('videosPage', 'heroLabel', v)} />
            <Field label="影音 Hero 標題" value={form.videosPage.heroTitle} onChange={(v) => set('videosPage', 'heroTitle', v)} />
            <Field label="影音頁 Meta 描述" value={form.videosPage.metaDescription || ''} onChange={(v) => set('videosPage', 'metaDescription', v)} rows={2} />
            <Field label="影音詳情返回連結" value={form.videosPage.backToList} onChange={(v) => set('videosPage', 'backToList', v)} />
            <Field label="影音找不到標題" value={form.videosPage.notFoundTitle} onChange={(v) => set('videosPage', 'notFoundTitle', v)} />
            <Field label="方案列表 Hero 標籤" value={form.solutionsPage.listHeroLabel} onChange={(v) => set('solutionsPage', 'listHeroLabel', v)} />
            <Field label="方案列表 Hero 標題" value={form.solutionsPage.listHeroTitle} onChange={(v) => set('solutionsPage', 'listHeroTitle', v)} />
            <Field label="方案列表 Meta 描述" value={form.solutionsPage.metaDescription || ''} onChange={(v) => set('solutionsPage', 'metaDescription', v)} rows={2} />
            <Field label="方案詳情標籤" value={form.solutionsPage.detailHeroLabel} onChange={(v) => set('solutionsPage', 'detailHeroLabel', v)} />
            <Field label="核心功能標題" value={form.solutionsPage.featuresTitle} onChange={(v) => set('solutionsPage', 'featuresTitle', v)} />
            <Field label="AI 新動態預設標題" value={form.aiNewsPage.allTitle} onChange={(v) => set('aiNewsPage', 'allTitle', v)} />
            <Field label="AI 新動態預設標籤" value={form.aiNewsPage.allLabel} onChange={(v) => set('aiNewsPage', 'allLabel', v)} />
            <Field label="AI 新動態 Meta 描述" value={form.aiNewsPage.metaDescription || ''} onChange={(v) => set('aiNewsPage', 'metaDescription', v)} rows={2} />
          </Section>

          <Section title="Sidebar">
            <Field label="訂閱標題" value={form.sidebar.newsletterTitle} onChange={(v) => set('sidebar', 'newsletterTitle', v)} />
            <Field label="訂閱描述" value={form.sidebar.newsletterDescription} onChange={(v) => set('sidebar', 'newsletterDescription', v)} rows={2} />
            <Field label="Email placeholder" value={form.sidebar.newsletterPlaceholder} onChange={(v) => set('sidebar', 'newsletterPlaceholder', v)} />
            <Field label="訂閱按鈕" value={form.sidebar.newsletterButton} onChange={(v) => set('sidebar', 'newsletterButton', v)} />
            <Field label="其他內容標題" value={form.sidebar.otherContentTitle} onChange={(v) => set('sidebar', 'otherContentTitle', v)} />
            <Field label="推薦課程標籤" value={form.sidebar.promoLabel} onChange={(v) => set('sidebar', 'promoLabel', v)} />
            <Field label="推薦課程標題" value={form.sidebar.promoTitle} onChange={(v) => set('sidebar', 'promoTitle', v)} />
            <Field label="推薦課程描述" value={form.sidebar.promoDescription} onChange={(v) => set('sidebar', 'promoDescription', v)} rows={2} />
            <Field label="推薦課程連結文字" value={form.sidebar.promoLinkText} onChange={(v) => set('sidebar', 'promoLinkText', v)} />
          </Section>

          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? '儲存中...' : '儲存全部文案'}</button>
        </form>
      </div>
    </>
  );
}
