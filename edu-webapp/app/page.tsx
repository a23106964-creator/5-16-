export default function Home() {
  return (
    <section className="w-full flex flex-col items-center justify-center text-center space-y-8 animate-fade-in-up">
      {/* Hero Section */}
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          나만의 <span className="text-blue-600">교육용 웹앱</span> 만들기
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          이곳은 교육용 서비스를 구축하기 위한 가장 깔끔하고 단순한 뼈대입니다.<br className="hidden sm:block" />
          복잡한 설정 없이 바로 Vercel에 배포하고, 원하는 기능을 마음껏 추가해보세요.
        </p>
      </div>

      {/* 여기에 새로운 기능이나 컴포넌트를 추가하세요 */}
      {/* 예: 학습 대시보드, 강의 목록 컴포넌트 등 */}
      
      <div className="pt-4">
        {/* 기능 추가를 위한 가짜(Placeholder) 버튼 */}
        <button 
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
        >
          시작하기 (Placeholder)
        </button>
      </div>

      {/* 여기에 추가적인 컴포넌트(예: 추천 강의 목록)를 배치할 수 있습니다 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16 w-full text-left">
        {/* 임시 카드 요소들 */}
        {[1, 2, 3].map((item) => (
          <div key={item} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold mb-4">
              {item}
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">기능 모듈 {item}</h3>
            <p className="text-sm text-slate-500">이곳에 교육용 모듈이나 컴포넌트를 추가하여 확장해 보세요.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
