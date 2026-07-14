import { Link, useLocation } from 'react-router-dom';
import SeoHead from '@/components/shared/SeoHead';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <SeoHead
        title="找不到頁面 | PRE MEDIA 未來序"
        description="您造訪的頁面不存在或已被移除。"
        path={location.pathname}
        noindex
      />
      <div className="max-w-md w-full">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-7xl font-light text-slate-300">404</h1>
            <div className="h-0.5 w-16 bg-slate-200 mx-auto"></div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-medium text-slate-800">找不到此頁面</h2>
            <p className="text-slate-600 leading-relaxed">
              頁面 <span className="font-medium text-slate-700">「{pageName || '/'}」</span> 不存在或已移除。
            </p>
          </div>

          <div className="pt-6">
            <Link
              to="/"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
            >
              返回首頁
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
