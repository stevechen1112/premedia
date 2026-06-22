import { useEffect, useState } from 'react';
import { api } from '../api';

const ICON_OPTIONS = ['Zap', 'Globe', 'Users', 'Lightbulb'];

export default function AboutEdit() {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    api.getAbout()
      .then((res) => setForm(res.data))
      .catch((err) => setLoadError(err.message || '載入失敗'));
  }, []);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setStat = (index, key, value) => {
    setForm((f) => {
      const stats = [...f.stats];
      stats[index] = { ...stats[index], [key]: value };
      return { ...f, stats };
    });
  };
  const setValue = (index, key, value) => {
    setForm((f) => {
      const values = [...f.values];
      values[index] = { ...values[index], [key]: value };
      return { ...f, values };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.updateAbout(form);
      setMessage('已儲存');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loadError) {
    return (
      <div className="card"><div className="error">{loadError}</div></div>
    );
  }

  if (!form) return <p className="muted">載入中...</p>;

  return (
    <>
      <div className="admin-header"><h2>關於我們</h2></div>
      <div className="card">
        {message && <div className="error" style={{ background: message === '已儲存' ? '#dcfce7' : undefined, color: message === '已儲存' ? '#166534' : undefined }}>{message}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>Hero 區塊</legend>
            <label>標籤<input value={form.heroLabel} onChange={(e) => set('heroLabel', e.target.value)} /></label>
            <label>標題<textarea value={form.heroTitle} onChange={(e) => set('heroTitle', e.target.value)} rows={2} /></label>
            <label>描述<textarea value={form.heroDescription} onChange={(e) => set('heroDescription', e.target.value)} /></label>
          </fieldset>

          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>使命區塊</legend>
            <label>標籤<input value={form.missionLabel} onChange={(e) => set('missionLabel', e.target.value)} /></label>
            <label>標題<input value={form.missionTitle} onChange={(e) => set('missionTitle', e.target.value)} /></label>
            {form.missionParagraphs.map((p, i) => (
              <label key={i}>
                段落 {i + 1}
                <textarea value={p} onChange={(e) => {
                  const missionParagraphs = [...form.missionParagraphs];
                  missionParagraphs[i] = e.target.value;
                  set('missionParagraphs', missionParagraphs);
                }} />
              </label>
            ))}
          </fieldset>

          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>數據統計</legend>
            {form.stats.map((s, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 8, marginBottom: 8 }}>
                <input value={s.value} placeholder="數值" onChange={(e) => setStat(i, 'value', e.target.value)} />
                <input value={s.label} placeholder="標籤" onChange={(e) => setStat(i, 'label', e.target.value)} />
              </div>
            ))}
          </fieldset>

          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>核心價值</legend>
            <label>區塊標籤<input value={form.valuesLabel} onChange={(e) => set('valuesLabel', e.target.value)} /></label>
            <label>區塊標題<input value={form.valuesTitle} onChange={(e) => set('valuesTitle', e.target.value)} /></label>
            {form.values.map((v, i) => (
              <div key={i} style={{ borderTop: '1px solid #eee', paddingTop: 12, marginTop: 12 }}>
                <label>
                  Icon
                  <select value={v.icon} onChange={(e) => setValue(i, 'icon', e.target.value)}>
                    {ICON_OPTIONS.map((icon) => <option key={icon}>{icon}</option>)}
                  </select>
                </label>
                <label>標題<input value={v.title} onChange={(e) => setValue(i, 'title', e.target.value)} /></label>
                <label>描述<textarea value={v.description} onChange={(e) => setValue(i, 'description', e.target.value)} /></label>
              </div>
            ))}
          </fieldset>

          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>CTA 區塊</legend>
            <label>標題<input value={form.ctaTitle} onChange={(e) => set('ctaTitle', e.target.value)} /></label>
            <label>描述<textarea value={form.ctaDescription} onChange={(e) => set('ctaDescription', e.target.value)} /></label>
            <label>按鈕文字<input value={form.ctaButtonText} onChange={(e) => set('ctaButtonText', e.target.value)} /></label>
          </fieldset>

          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? '儲存中...' : '儲存'}</button>
        </form>
      </div>
    </>
  );
}
