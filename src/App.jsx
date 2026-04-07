import { useState } from 'react';
import { FaInstagram, FaFacebook, FaTelegram, FaTiktok, FaSearch, FaGlobe, FaGraduationCap, FaHandsHelping, FaShoppingCart, FaIndustry, FaExclamationTriangle, FaCheckCircle, FaSync, FaChartPie, FaFilter, FaLightbulb, FaPlay } from 'react-icons/fa';
import './index.css';

const questions = [
  {
    id: 'isOwner',
    title: 'Siz biznes egasimisiz?',
    type: 'choice',
    options: [
      { label: 'Ha, biznes egasiman', value: 'yes', icon: '👨‍💼' },
      { label: 'Yo\'q, menejerman/boshqaman', value: 'no', icon: '👨‍💻' }
    ]
  },
  {
    id: 'hasCRM',
    title: 'Sizda CRM tizimi mavjudmi?',
    subtitle: 'Mijozlar hisobini yuritish va sotuvni nazorat qilish uchun (masalan, AmoCRM, Bitrix24)',
    type: 'choice',
    options: [
      { label: 'Ha, mavjud', value: 'yes', icon: '✅' },
      { label: 'Yo\'q, mavjud emas', value: 'no', icon: '❌' }
    ]
  },
  {
    id: 'hasSalesDept',
    title: 'Alohida sotuv bo‘limi bormi?',
    type: 'choice',
    options: [
      { label: 'Ha, menejerlar bor', value: 'yes', icon: '👥' },
      { label: 'Yo\'q, o\'zim sotaman', value: 'myself', icon: '🙋‍♂️' },
      { label: 'Yo\'q, sotuv bo\'limi yo\'q', value: 'no', icon: '❌' }
    ]
  },
  {
    id: 'socialMediaState',
    title: 'Ijtimoiy tarmoqlaringiz holati (Upakovka)?',
    type: 'choice',
    options: [
      { label: 'Zo\'r holatda', value: 'good', icon: '🔥' },
      { label: 'O\'rtacha', value: 'normal', icon: '👍' },
      { label: 'Yomon / Endi boshladik', value: 'bad', icon: '📉' }
    ]
  },
  {
    id: 'niche',
    title: 'Biznesingiz qaysi sohada?',
    subtitle: 'O\'zingizning sohangizni tanlang',
    type: 'choice',
    options: [
      { label: 'Ta\'lim (Kurslar, Maktablar)', value: 'Ta\'lim', icon: <FaGraduationCap /> },
      { label: 'Xizmat ko\'rsatish (Tibbiyot...)', value: 'Xizmat ko\'rsatish', icon: <FaHandsHelping /> },
      { label: 'Savdo (Do\'konlar, B2B, B2C)', value: 'Savdo', icon: <FaShoppingCart /> },
      { label: 'Ishlab chiqarish (Zavod, Tsex)', value: 'Ishlab chiqarish', icon: <FaIndustry /> },
      { label: 'Boshqa', value: 'Boshqa', icon: <FaGlobe /> }
    ]
  },
  {
    id: 'adPlatform',
    title: 'Asosiy reklama platformangiz qaysi?',
    type: 'choice',
    options: [
      { label: 'Instagram', value: 'Instagram', icon: <FaInstagram /> },
      { label: 'Facebook', value: 'Facebook', icon: <FaFacebook /> },
      { label: 'Telegram', value: 'Telegram', icon: <FaTelegram /> },
      { label: 'TikTok', value: 'TikTok', icon: <FaTiktok /> },
      { label: 'Google/Yandex', value: 'Search', icon: <FaSearch /> },
      { label: 'Boshqa', value: 'Other', icon: <FaGlobe /> }
    ]
  },
  {
    id: 'incomeGoal',
    title: 'Oylik DAROMAD maqsadingiz qancha?',
    subtitle: '$ (Dollar) hisobida kiriting. Masalan: 10000',
    type: 'number',
    placeholder: '10000'
  },
  {
    id: 'avgCheck',
    title: 'O‘rtacha chek qancha?',
    subtitle: 'Bitta mijoz sizga o\'rtacha qancha pul to\'laydi ($ da)',
    type: 'number',
    placeholder: '60'
  },
  {
    id: 'salesConv',
    title: 'Sotuv konversiyasi necha foiz (%)?',
    subtitle: '100 ta murojaatdan (lid) nechtasi sotib oladi? Masalan: 30',
    type: 'number',
    placeholder: '30'
  }
];

function App() {
  const [currentStep, setCurrentStep] = useState('intro');
  const [answers, setAnswers] = useState({
    isOwner: '',
    hasCRM: '',
    hasSalesDept: '',
    socialMediaState: '',
    niche: '',
    adPlatform: '',
    incomeGoal: '',
    avgCheck: '',
    salesConv: ''
  });

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setCurrentStep('results');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleOptionSelect = (value) => {
    const questionId = questions[currentStep].id;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleInputChange = (e) => {
    const questionId = questions[currentStep].id;
    setAnswers(prev => ({ ...prev, [questionId]: e.target.value }));
  };

  const isCurrentStepValid = () => {
    if (currentStep === 'intro' || currentStep === 'results') return true;
    const currentQ = questions[currentStep];
    const val = answers[currentQ.id];
    return val && val.toString().trim() !== '';
  };

  const calculateResults = () => {
    const incomeGoal = parseFloat(answers.incomeGoal) || 0;
    const avgCheck = parseFloat(answers.avgCheck) || 1;
    let baseConv = parseFloat(answers.salesConv) || 30;

    // Penalty calculations
    let expectedLossPct = 0;
    if (answers.hasCRM === 'no') expectedLossPct += 20;
    if (answers.hasSalesDept === 'myself' || answers.hasSalesDept === 'no') expectedLossPct += 20;

    // Adjusting conversion logic based on prompt: "Sizda tizim bo‘lmagani uchun real budjet 40% ga qimmatroq tushishi mumkin."
    const realConv = baseConv; // the user inputted base conviction is assumed raw. If it drops due to CRM absence:
    const requiredClients = Math.ceil(incomeGoal / avgCheck);
    const requiredLeads = Math.ceil((requiredClients * 100) / realConv);

    // Benchmarks
    const leadCostMap = {
      'Instagram': 1.2,
      'Facebook': 1.0,
      'Telegram': 0.8,
      'TikTok': 0.5,
      'Search': 2.5,
      'Other': 1.5
    };
    const cplBenchmark = leadCostMap[answers.adPlatform] || 1.0;
    const minBudget = requiredLeads * (cplBenchmark * 0.8);
    const optBudget = requiredLeads * (cplBenchmark * 1.5);

    // Inflated budget due to system loss
    const penaltyMultiplier = 1 + (expectedLossPct / 100);
    const realOptBudget = optBudget * penaltyMultiplier;

    let riskLevel = 'Yashil';
    let riskClass = 'badge-success';
    if (expectedLossPct === 20) { riskLevel = 'Sariq (O\'rtacha)'; riskClass = 'badge-warning'; }
    if (expectedLossPct >= 40) { riskLevel = 'Qizil (Yuqori)'; riskClass = 'badge-danger'; }

    return {
      requiredClients,
      requiredLeads,
      minBudget,
      optBudget,
      realOptBudget,
      expectedLossPct,
      riskLevel,
      riskClass,
      cplBenchmark
    };
  };

  const renderIntro = () => (
    <div className="glass-panel animate-fade-in" style={{textAlign: 'center', padding: '3rem 1.5rem'}}>
      <h1>Marketing & Byudjet <span className="title-gradient">Auditi</span></h1>
      <p className="subtitle" style={{maxWidth: '500px', margin: '0 auto 3rem auto'}}>
        9 ta savolga javob bering va biznesingiz uchun optimal byudjet hamda strategiyani tez va aniq aniqlang.
      </p>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon"><FaChartPie /></div>
          <div className="feature-text">Moliyaviy tahlil</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><FaFilter /></div>
          <div className="feature-text">Funnel hisob-kitob</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><FaLightbulb /></div>
          <div className="feature-text">Aniq tavsiyalar</div>
        </div>
      </div>

      <button className="btn btn-primary" style={{marginTop: '3.5rem', width: 'auto', padding: '1rem 3rem'}} onClick={() => setCurrentStep(0)}>
        Auditni boshlash <FaPlay style={{marginLeft: '0.75rem', fontSize: '0.9rem'}} />
      </button>
    </div>
  );

  const renderQuestionnaire = () => {
    const q = questions[currentStep];
    const progress = ((currentStep) / questions.length) * 100;

    return (
      <div className="glass-panel animate-fade-in" key={currentStep}>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        
        <h2>{q.title}</h2>
        {q.subtitle && <p className="subtitle">{q.subtitle}</p>}

        <div className="form-group" style={{ marginTop: '2rem' }}>
          {q.type === 'choice' && (
            <div className={`options-grid ${q.options.length > 2 ? 'grid-cols-2' : ''}`}>
              {q.options.map(opt => (
                <div 
                  key={opt.value} 
                  className={`option-card ${answers[q.id] === opt.value ? 'selected' : ''}`}
                  onClick={() => handleOptionSelect(opt.value)}
                >
                  <span className="option-icon">{opt.icon}</span>
                  <span className="option-text">{opt.label}</span>
                </div>
              ))}
            </div>
          )}

          {(q.type === 'text' || q.type === 'number') && (
            <input 
              type={q.type}
              className="form-input"
              placeholder={q.placeholder}
              value={answers[q.id]}
              onChange={handleInputChange}
            />
          )}
        </div>

        <div className="form-navigation">
          <button 
            className="btn btn-secondary" 
            onClick={handlePrev} 
            disabled={currentStep === 0}
          >
            ← Orqaga
          </button>
          <button 
            className="btn btn-primary" 
            onClick={handleNext} 
            disabled={!isCurrentStepValid()}
          >
            {currentStep === questions.length - 1 ? 'Natijani ko\'rish' : 'Keyingisi'}
          </button>
        </div>
      </div>
    );
  };

  const renderResults = () => {
    const res = calculateResults();

    return (
      <div className="glass-panel animate-fade-in dashboard-wrapper">
        <h1>📊 Audit Natijalari</h1>
        <p className="subtitle">Biznes tizimingiz va moliyaviy maqsadingiz tahlili</p>

        {/* Holat kartochkalari */}
        <div className="dashboard-grid">
          <div className="data-card">
            <div className="card-header">📋 Biznes holati</div>
            <ul className="result-list">
              <li>
                <span className="result-label">CRM Tizimi:</span>
                <span className="result-val">{answers.hasCRM === 'yes' ? '✅ Mavjud' : '❌ Yo\'q'}</span>
              </li>
              <li>
                <span className="result-label">Sotuv bo'limi:</span>
                <span className="result-val">
                  {answers.hasSalesDept === 'yes' ? '✅ Bor' : answers.hasSalesDept === 'myself' ? '🙋‍♂️ O\'zim sotaman' : '❌ Yo\'q'}
                </span>
              </li>
              <li>
                <span className="result-label">Ijtimoiy tarmoqlar:</span>
                <span className="result-val">
                  {answers.socialMediaState === 'good' ? '✅ Zo\'r' : answers.socialMediaState === 'normal' ? '👍 O\'rtacha' : '❌ Yomon'}
                </span>
              </li>
              <li>
                <span className="result-label">Xavf darajasi:</span>
                <span className={`badge ${res.riskClass}`}>{res.riskLevel}</span>
              </li>
            </ul>
          </div>

          <div className="data-card">
            <div className="card-header">🎯 Moliyaviy maqsad</div>
            <div className="card-value highlight">${parseFloat(answers.incomeGoal).toLocaleString()}</div>
            <div className="card-subtitle">Oylik daromad maqsadi</div>
            <ul className="result-list" style={{ marginTop: '1rem' }}>
              <li>
                <span className="result-label">O'rtacha chek:</span>
                <span className="result-val">${parseFloat(answers.avgCheck).toLocaleString()}</span>
              </li>
              <li>
                <span className="result-label">Kerakli mijozlar:</span>
                <span className="result-val">{res.requiredClients} ta</span>
              </li>
            </ul>
          </div>

          <div className="data-card">
            <div className="card-header">📈 Funnel hisob-kitobi</div>
            <ul className="result-list">
              <li>
                <span className="result-label">Konversiya:</span>
                <span className="result-val">{answers.salesConv}%</span>
              </li>
              <li>
                <span className="result-label" style={{color: '#fff', fontWeight: 'bold'}}>Kerakli lidlar (Surovlar):</span>
                <span className="result-val" style={{color: '#fff', fontSize: '1.2rem'}}>{res.requiredLeads} ta</span>
              </li>
              <li>
                <span className="result-label">Formula:</span>
                <span className="result-val" style={{fontSize: '0.85rem'}}>${answers.incomeGoal} / ${answers.avgCheck} / {answers.salesConv}%</span>
              </li>
            </ul>
          </div>

          <div className="data-card">
            <div className="card-header">💸 Reklama budjeti ({answers.adPlatform})</div>
            <ul className="result-list">
              <li>
                <span className="result-label">Ttaxminiy Lid narxi (CPL):</span>
                <span className="result-val">${(res.cplBenchmark * 0.8).toFixed(1)} - ${(res.cplBenchmark * 1.5).toFixed(1)}</span>
              </li>
              <li>
                <span className="result-label">Minimal budjet:</span>
                <span className="result-val">${Math.round(res.minBudget).toLocaleString()}</span>
              </li>
              <li>
                <span className="result-label">Optimal budjet:</span>
                <span className="result-val highlight" style={{fontSize: '1.2rem'}}>${Math.round(res.optBudget).toLocaleString()}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Ogohlantirishlar yoki Xursandchilik */}
        {res.expectedLossPct > 0 ? (
          <div className="alert alert-danger">
            <div className="alert-icon"><FaExclamationTriangle /></div>
            <div className="alert-content">
              <span className="alert-title text-danger">Muhim ogohlantirishlar ($ samaradorlik jarimasi):</span>
              {answers.hasCRM === 'no' && <p>❌ CRM yo'qligi sababli lidlarning yo'qotilishi (+20%)</p>}
              {(answers.hasSalesDept === 'myself' || answers.hasSalesDept === 'no') && <p>❌ Professional sotuvchilar yo'qligi sababli past konversiya (+20%)</p>}
              <p style={{ marginTop: '0.5rem' }}>
                Sizda tizim bo‘lmagani uchun real budjet o'rtacha {res.expectedLossPct}% ga qimmatroq tushishi va tahminan <strong className="text-danger">${Math.round(res.realOptBudget).toLocaleString()}</strong> gacha yetishi mumkin!
              </p>
            </div>
          </div>
        ) : (
          <div className="alert alert-success">
            <div className="alert-icon"><FaCheckCircle /></div>
            <div className="alert-content">
              <span className="alert-title text-success">Biznes tizimi mukammal holatda!</span>
              <p>✅ Sizda CRM va Sotuv bo'limi to'g'ri yo'lga qo'yilgani sababli mijozlar yo'qotilmaydi va byudjetga samaradorlik jarimasi hisoblanmaydi (0%).</p>
            </div>
          </div>
        )}

        {/* Tavsiyalar */}
        <div className="alert alert-success">
          <div className="alert-icon"><FaCheckCircle /></div>
          <div className="alert-content">
            <span className="alert-title text-success">Tavsiyalarimiz:</span>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', lineHeight: '1.6' }}>
              {answers.hasCRM === 'no' && <li style={{marginBottom: '0.5rem'}}>Zudlik bilan CRM tizimi (AmoCRM/Bitrix24) o‘rnating, bu mijozlarni yo'qotmaslik evaziga budjetni ~20% tejaydi.</li>}
              {(answers.hasSalesDept === 'myself' || answers.hasSalesDept === 'no') && <li style={{marginBottom: '0.5rem'}}>Lidlar kuyib ketmasligi uchun alohida e'tibor qarata oladigan qobiliyatli sotuv menejeri yollang yoki o'qiting.</li>}
              <li>Reklamani avval kichik summa (Test) bilan boshlab, CPL ni (1 ta lid narxini) aniqlang, so'ngra masshtab qiling.</li>
            </ul>
          </div>
        </div>

        <button 
          className="btn btn-primary" 
          style={{ marginTop: '2.5rem', gap: '0.5rem' }}
          onClick={() => {
            setAnswers({
              isOwner: '', hasCRM: '', hasSalesDept: '', socialMediaState: '',
              niche: '', adPlatform: '', incomeGoal: '', avgCheck: '', salesConv: ''
            });
            setCurrentStep('intro');
          }}
        >
          <FaSync /> Boshidan boshlash
        </button>
      </div>
    );
  };

  return (
    <div className="app-container">
      {currentStep === 'intro' ? renderIntro() : currentStep !== 'results' ? renderQuestionnaire() : renderResults()}
    </div>
  );
}

export default App;
