import React, { useState, useEffect } from 'react';
import { Shield, Lock, GraduationCap, Wifi, Printer, AlertTriangle, CheckCircle, User, Server, Eye, EyeOff, RefreshCw, ArrowRight, BookOpen, Monitor } from 'lucide-react';

const CyberSchoolApp = () => {
  const [mode, setMode] = useState('landing'); // landing, student, teacher
  const [author] = useState("Нигматдинов Инсаф, 11Б");

  const renderContent = () => {
    switch (mode) {
      case 'student':
        return <StudentDashboard onBack={() => setMode('landing')} />;
      case 'teacher':
        return <TeacherDashboard onBack={() => setMode('landing')} />;
      default:
        return <LandingPage onSelectMode={setMode} author={author} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {renderContent()}
    </div>
  );
};

// --- LANDING PAGE ---
const LandingPage = ({ onSelectMode, author }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-indigo-900 text-white p-4">
      <div className="text-center mb-12 animate-fade-in-up">
        <div className="flex justify-center mb-4">
          <Shield size={64} className="text-cyan-400" />
        </div>
        <h1 className="text-5xl font-bold mb-2 tracking-tight">CyberSchool Protect</h1>
        <p className="text-xl text-blue-200">Обучающая платформа по информационной безопасности</p>
        <div className="mt-4 inline-block bg-white/10 px-4 py-1 rounded-full text-sm backdrop-blur-sm">
          Автор: {author}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        <button 
          onClick={() => onSelectMode('student')}
          className="group relative overflow-hidden bg-white/10 hover:bg-white/20 border border-white/20 p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:scale-105 text-left"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <User size={120} />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-cyan-500 rounded-lg shadow-lg">
              <GraduationCap size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold">Я Ученик</h2>
          </div>
          <p className="text-blue-100 mb-4">Научись защищать свои аккаунты, распознавать фишинг и создавать неуязвимые пароли.</p>
          <div className="flex items-center text-cyan-300 font-semibold group-hover:translate-x-2 transition-transform">
            Начать обучение <ArrowRight size={18} className="ml-2" />
          </div>
        </button>

        <button 
          onClick={() => onSelectMode('teacher')}
          className="group relative overflow-hidden bg-slate-900/40 hover:bg-slate-900/60 border border-white/20 p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:scale-105 text-left"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Server size={120} />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-indigo-500 rounded-lg shadow-lg">
              <Shield size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold">Я Учитель</h2>
          </div>
          <p className="text-indigo-100 mb-4">Защита школьной инфраструктуры, проверка Wi-Fi и принтеров, управление рисками.</p>
          <div className="flex items-center text-indigo-300 font-semibold group-hover:translate-x-2 transition-transform">
            Начать обучение <ArrowRight size={18} className="ml-2" />
          </div>
        </button>
      </div>
    </div>
  );
};

// --- STUDENT DASHBOARD ---
const StudentDashboard = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('password');

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={onBack}>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Shield size={20} className="text-blue-600" />
            </div>
            <span className="font-bold text-slate-800">CyberSchool <span className="text-blue-600">Student</span></span>
          </div>
          <button onClick={onBack} className="text-slate-500 hover:text-slate-800 font-medium text-sm">
            Выйти
          </button>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-3 gap-2 mb-8 bg-slate-200 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('learn')}
            className={`py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'learn' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-800'}`}
          >
            📚 Теория
          </button>
          <button 
            onClick={() => setActiveTab('password')}
            className={`py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'password' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-800'}`}
          >
            🔑 Пароли
          </button>
          <button 
            onClick={() => setActiveTab('quiz')}
            className={`py-2 px-4 rounded-lg font-medium transition-all ${activeTab === 'quiz' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-800'}`}
          >
            🧪 Тест
          </button>
        </div>

        {activeTab === 'learn' && <StudentLearn />}
        {activeTab === 'password' && <PasswordChecker />}
        {activeTab === 'quiz' && <PhishingQuiz />}
      </main>
    </div>
  );
};

const StudentLearn = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
        <Lock className="text-blue-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Зачем нужны сложные пароли?</h3>
      <p className="text-slate-600">Пароль "123456" взламывается за 0.001 секунды. Сложный пароль — это твой первый щит от кражи аккаунта в Brawl Stars или ВК.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-4">
        <AlertTriangle className="text-orange-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Что такое Фишинг?</h3>
      <p className="text-slate-600">Мошенники создают фальшивые сайты (vk-bonus.ru вместо vk.com), чтобы украсть логин и пароль.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
        <User className="text-green-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Личные данные в соцсетях</h3>
      <p className="text-slate-600">Не публикуй адрес, номер школы, фото паспорта. По этим данным тебя могут найти или обмануть.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mb-4">
        <Wifi className="text-purple-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Общественный Wi-Fi</h3>
      <p className="text-slate-600">В кафе или торговом центре не заходи в банк или почту через открытый Wi-Fi — данные могут перехватить.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4">
        <RefreshCw className="text-red-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Двухфакторная аутентификация (2FA)</h3>
      <p className="text-slate-600">Включи подтверждение по SMS или в приложении. Даже если пароль украдут — аккаунт останется в безопасности.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mb-4">
        <Eye className="text-yellow-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Скам в играх и мессенджерах</h3>
      <p className="text-slate-600">Сообщения вроде «Отдам аккаунт с 1000 гемов за твой номер» — это развод. Никому не передавай данные.</p>
    </div>
  </div>
);

const TeacherLearn = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
      <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
        <Monitor className="text-indigo-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Блокировка экрана (Win+L)</h3>
      <p className="text-slate-600">Отходя от компьютера даже на минуту — блокируйте экран. Ученики могут быстро установить вредоносное ПО.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
      <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4">
        <AlertTriangle className="text-red-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Целевой фишинг (Spear Phishing)</h3>
      <p className="text-slate-600">Письма от «директора» или «Минпросвещения» с вложением — частый приём. Всегда звоните отправителю для проверки.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
      <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mb-4">
        <Server className="text-purple-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Опасность USB-флешек</h3>
      <p className="text-slate-600">Найденные флешки — популярный способ атаки. Никогда не вставляйте неизвестные носители в школьные ПК.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
      <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mb-4">
        <RefreshCw className="text-orange-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Обновления ПО</h3>
      <p className="text-slate-600">Устаревшая Windows или браузер — лёгкая цель. Включайте автоматическое обновление на всех школьных компьютерах.</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
      <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mb-4">
        <Server className="text-green-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Резервное копирование</h3>
      <p className="text-slate-600">Важные документы (журналы, отчёты) храните в двух местах: на сервере и в облаке (Яндекс.Диск, Облако Mail.ru).</p>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
      <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mb-4">
        <User className="text-yellow-600" />
      </div>
      <h3 className="text-xl font-bold mb-2">Социальная инженерия</h3>
      <p className="text-slate-600">Звонок «из техподдержки» с просьбой назвать пароль — обман. Никогда не сообщайте пароли по телефону.</p>
    </div>
  </div>
);

const PasswordChecker = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [metrics, setMetrics] = useState({ score: 0, label: 'Введите пароль', color: 'bg-slate-200' });
  const [advice, setAdvice] = useState('Начните вводить пароль, чтобы проверить его силу.');

  useEffect(() => {
    if (!password) {
      setMetrics({ score: 0, label: 'Ожидание ввода...', color: 'bg-slate-200' });
      setAdvice('Пароль нигде не сохраняется. Проверка идет прямо в браузере.');
      return;
    }

    let score = 0;
    let feedback = [];

    // Length Check
    if (password.length > 8) score += 30;
    else feedback.push("Слишком короткий. Нужно минимум 8 символов.");

    // Numbers
    if (/\d/.test(password)) score += 20;
    else feedback.push("Добавьте цифры.");

    // Special Chars
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 30;
    else feedback.push("Нет спецсимволов (!@#$).");

    // Case
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 20;
    else feedback.push("Используйте большие и маленькие буквы.");

    let label = '';
    let color = '';
    let finalAdvice = '';

    if (score < 40) {
      label = '🔴 Слабый';
      color = 'bg-red-500';
      finalAdvice = "Это очень слабый пароль. Его взломают мгновенно. " + feedback.join(" ");
    } else if (score < 80) {
      label = '🟡 Средний';
      color = 'bg-yellow-500';
      finalAdvice = "Неплохо, но можно лучше. " + feedback.join(" ");
    } else {
      label = '🟢 Надёжный';
      color = 'bg-green-500';
      finalAdvice = "Отличная работа! Такой пароль взломать очень трудно.";
    }

    setMetrics({ score, label, color });
    setAdvice(finalAdvice);

  }, [password]);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 max-w-xl mx-auto animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <Lock className="mr-2 text-blue-600" /> Проверка надёжности
      </h2>
      
      <div className="relative mb-4">
        <input 
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Введите пароль для проверки"
          className="w-full p-4 pr-12 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-lg font-mono"
        />
        <button 
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="font-bold text-slate-700">{metrics.label}</span>
          <span className="text-slate-500">{metrics.score}%</span>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`h-full ${metrics.color} transition-all duration-500 ease-out`} 
            style={{ width: `${metrics.score}%` }}
          />
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start space-x-3">
        <div className="bg-blue-200 p-1 rounded-full mt-1">
          <BookOpen size={16} className="text-blue-700" />
        </div>
        <div>
          <h4 className="font-bold text-blue-800 text-sm uppercase tracking-wide mb-1">Совет ИИ</h4>
          <p className="text-blue-900 text-sm leading-relaxed">{advice}</p>
        </div>
      </div>

      <p className="mt-4 text-xs text-center text-slate-400 flex items-center justify-center">
        <Shield size={12} className="mr-1" /> Пароль не отправляется на сервер и не сохраняется.
      </p>
    </div>
  );
};

const PhishingQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const questions = [
  {
    text: "Вам пришло письмо от 'Администрации ВК': 'Ваш аккаунт взломан, смените пароль по ссылке: vk-support-secure.com'. Ваши действия?",
    options: [
      { text: "Срочно перейти и сменить пароль", correct: false },
      { text: "Удалить письмо и зайти в ВК через официальное приложение", correct: true }
    ],
    explanation: "Это фишинг. Официальный домен — только vk.com."
  },
  {
    text: "Друг прислал файл 'homework.exe' в Телеграм. Скачаем?",
    options: [
      { text: "Конечно, это же друг", correct: false },
      { text: "Спрошу у него, что это. EXE-файлы опасны", correct: true }
    ],
    explanation: "Аккаунт друга могли взломать. .exe — исполняемый файл, может содержать вирус."
  },
  {
    text: "На школьном компьютере браузер предлагает сохранить пароль от почты. Соглашаемся?",
    options: [
      { text: "Да, так удобнее", correct: false },
      { text: "Нет, никогда", correct: true }
    ],
    explanation: "На общественных ПК пароли сохранять нельзя — следующий пользователь сможет войти в твой аккаунт."
  },
  {
    text: "В Instagram пришло сообщение: 'Ты выиграл iPhone, перейди по ссылке и введи данные'. Что делать?",
    options: [
      { text: "Перейти и заполнить форму", correct: false },
      { text: "Игнорировать — это развод", correct: true }
    ],
    explanation: "Классический скам. Официальные розыгрыши не просят личные данные в личных сообщениях."
  },
  {
    text: "Можно ли использовать один и тот же пароль для ВК, почты и игры?",
    options: [
      { text: "Да, так проще запомнить", correct: false },
      { text: "Нет, лучше разные пароли", correct: true }
    ],
    explanation: "Если взломают один аккаунт — получат доступ ко всем."
  },
  {
    text: "Что лучше включить для дополнительной защиты аккаунта?",
    options: [
      { text: "Ничего не нужно", correct: false },
      { text: "Двухфакторную аутентификацию (2FA)", correct: true }
    ],
    explanation: "Даже если пароль украдут, без второго фактора (SMS или приложение) войти не смогут."
  },
  {
    text: "В общественном Wi-Fi в кафе вы решаете зайти в онлайн-банк. Это безопасно?",
    options: [
      { text: "Да, если пароль сложный", correct: false },
      { text: "Нет, лучше подождать до дома", correct: true }
    ],
    explanation: "Открытые сети позволяют перехватывать трафик. Используйте VPN или мобильный интернет."
  },
  {
    text: "Кто-то в Discord предлагает 'бесплатный нитро' за переход по ссылке. Стоит ли кликать?",
    options: [
      { text: "Да, вдруг правда", correct: false },
      { text: "Нет, это мошенничество", correct: true }
    ],
    explanation: "Официальный Nitro покупается только через сайт Discord. Такие ссылки крадут аккаунт."
  }
];

  const handleAnswer = (isCorrect) => {
    setAnswered(true);
    if (isCorrect) setScore(score + 1);
    setFeedback(isCorrect ? "✅ Правильно!" : "❌ Ошибка!");
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setFeedback(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
    setFeedback(null);
  };

  if (showResult) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-md text-center max-w-lg mx-auto animate-fade-in">
        <div className="mb-6 inline-flex p-4 rounded-full bg-blue-100 text-blue-600">
          <GraduationCap size={48} />
        </div>
        <h2 className="text-2xl font-bold mb-4">Результат теста</h2>
        <p className="text-4xl font-bold text-blue-600 mb-2">{score} из {questions.length}</p>
        <p className="text-slate-600 mb-8">
          {score === questions.length ? "Вы настоящий эксперт по безопасности!" : "Стоит повторить теорию."}
        </p>
        <button onClick={resetQuiz} className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-xl font-bold transition-all">
          Пройти заново
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md max-w-2xl mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Вопрос {currentQuestion + 1}/{questions.length}</h2>
        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Тест на внимательность</span>
      </div>
      
      <p className="text-lg mb-8 font-medium">{questions[currentQuestion].text}</p>
      
      <div className="space-y-3">
        {questions[currentQuestion].options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => !answered && handleAnswer(option.correct)}
            className={`w-full p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
              answered 
                ? option.correct 
                  ? 'bg-green-100 border-green-500 text-green-900' 
                  : 'bg-red-50 border-red-200 opacity-60'
                : 'border-slate-200 hover:border-blue-500 hover:bg-blue-50'
            }`}
            disabled={answered}
          >
            {option.text}
            {answered && option.correct && <CheckCircle size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-green-600" />}
          </button>
        ))}
      </div>

      {answered && (
        <div className="mt-6 animate-fade-in">
          <div className={`p-4 rounded-xl mb-4 ${feedback.includes("Правильно") ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
            <p className="font-bold mb-1">{feedback}</p>
            <p className="text-sm">{questions[currentQuestion].explanation}</p>
          </div>
          <button 
            onClick={nextQuestion}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center"
          >
            {currentQuestion < questions.length - 1 ? "Следующий вопрос" : "Завершить тест"} <ArrowRight size={18} className="ml-2" />
          </button>
        </div>
      )}
    </div>
  );
};

// --- TEACHER DASHBOARD ---
const TeacherDashboard = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('printers');

  return (
    <div className="flex flex-col min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={onBack}>
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Shield size={20} className="text-white" />
            </div>
            <span className="font-bold">CyberSchool <span className="text-indigo-400">Admin</span></span>
          </div>
          <button onClick={onBack} className="text-slate-400 hover:text-white font-medium text-sm">
            Выйти из режима
          </button>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8 max-w-5xl mx-auto w-full">
        <div className="bg-white rounded-xl shadow-sm p-2 mb-8 inline-flex flex-wrap gap-2">
          <button 
            onClick={() => setActiveTab('printers')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${activeTab === 'printers' ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Printer size={18} />
            <span>Принтеры и техника</span>
          </button>
          <button 
            onClick={() => setActiveTab('wifi')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${activeTab === 'wifi' ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Wifi size={18} />
            <span>Wi-Fi и Сеть</span>
          </button>
          <button 
            onClick={() => setActiveTab('learn')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${activeTab === 'learn' ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <BookOpen size={18} />
            <span>Теория</span>
          </button>
          <button 
            onClick={() => setActiveTab('password')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${activeTab === 'password' ? 'bg-indigo-100 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Lock size={18} />
            <span>Пароли</span>
          </button>
        </div>

        {activeTab === 'printers' && <TeacherPrinters />}
        {activeTab === 'wifi' && <TeacherWifi />}
        {activeTab === 'learn' && <TeacherLearn />}
        {activeTab === 'password' && <PasswordChecker />}
      </main>
    </div>
  );
};

const TeacherPrinters = () => (
  <div className="space-y-6 animate-fade-in">
    <div className="bg-white border-l-4 border-red-500 rounded-r-xl shadow-sm p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
        <AlertTriangle className="text-red-500 mr-2" />
        Главная уязвимость: Дефолтные пароли
      </h2>
      <p className="text-slate-600 mb-4 text-lg">
        Многие школьные принтеры и МФУ до сих пор используют заводские настройки.
        Злоумышленник может получить доступ к истории печати (включая контрольные работы и личные дела) за секунды.
      </p>
      
      <div className="bg-slate-100 p-4 rounded-lg font-mono text-sm border border-slate-300 mb-6">
        <p className="text-slate-500 mb-1">// Пример типичной уязвимости:</p>
        <p><span className="text-purple-600">Login:</span> admin</p>
        <p><span className="text-purple-600">Password:</span> admin <span className="text-red-500 font-bold ml-2">← ОПАСНО!</span></p>
        <p className="mt-2 text-slate-500">// Или: 1234, 0000, пустое поле.</p>
      </div>

      <h3 className="font-bold text-lg mb-3">Чек-лист защиты техники:</h3>
      <ul className="space-y-3">
        {[
          "Смените стандартный пароль 'admin' на сложный (минимум 12 символов).",
          "Отключите доступ к принтерам из внешней сети (оставьте только локальный).",
          "Обновите прошивку (Firmware) устройств до последней версии.",
          "Заклейте физические USB-порты, если они не используются."
        ].map((item, idx) => (
          <li key={idx} className="flex items-start">
            <div className="min-w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3 text-sm font-bold mt-1">{idx + 1}</div>
            <span className="text-slate-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex items-center mb-4">
          <Server className="text-indigo-600 mr-2" />
          <h3 className="font-bold text-lg">Админ-панели</h3>
        </div>
        <p className="text-sm text-slate-600">
          Электронные журналы и школьные серверы часто атакуют методом перебора (Brute-force).
          Убедитесь, что после 5 неудачных попыток входа аккаунт блокируется на 15 минут.
        </p>
      </div>
      <div className="bg-indigo-600 p-6 rounded-xl shadow-sm text-white">
        <h3 className="font-bold text-lg mb-2">Совет учителю</h3>
        <p className="text-indigo-100 text-sm">
          Если вы используете один и тот же пароль для почты, ЭЖД и принтера — взлом одного устройства приведет к падению всей системы. Используйте менеджеры паролей.
        </p>
      </div>
    </div>
  </div>
);

const TeacherWifi = () => (
  <div className="bg-white rounded-xl shadow-sm p-8 animate-fade-in">
    <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Безопасность Wi-Fi</h2>
        <p className="text-slate-500">Аудит беспроводной сети школы</p>
      </div>
      <Wifi size={48} className="text-indigo-200" />
    </div>

    <div className="space-y-8">
      <div>
        <h3 className="font-bold text-lg text-indigo-900 mb-4">Разделение сетей (Segregation)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-green-200 bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold text-green-800 flex items-center"><CheckCircle size={16} className="mr-2"/> Учительская сеть</h4>
            <p className="text-sm text-green-700 mt-1">Доступ к принтерам, серверам, журналам. Скрытый SSID. Фильтрация по MAC-адресам.</p>
          </div>
          <div className="border border-yellow-200 bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-bold text-yellow-800 flex items-center"><User size={16} className="mr-2"/> Гостевая (Ученики)</h4>
            <p className="text-sm text-yellow-700 mt-1">Полная изоляция от школьной техники. Ограничение скорости. Блокировка торрентов.</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg text-indigo-900 mb-4">Рекомендации по паролям</h3>
        <div className="space-y-4">
          <div className="flex items-start bg-slate-50 p-4 rounded-lg">
            <div className="min-w-[40px] text-2xl">❌</div>
            <div>
              <p className="font-bold text-slate-800">School123, 12345678, Password</p>
              <p className="text-sm text-slate-500">Подбираются школьниками за 5 минут с помощью приложений на телефоне.</p>
            </div>
          </div>
          <div className="flex items-start bg-indigo-50 p-4 rounded-lg border border-indigo-100">
            <div className="min-w-[40px] text-2xl">✅</div>
            <div>
              <p className="font-bold text-indigo-900">Смена пароля раз в четверть</p>
              <p className="text-sm text-indigo-700">Меняйте пароль от Wi-Fi после окончания каждой четверти. Выпускники не должны иметь доступ к сети.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default CyberSchoolApp;