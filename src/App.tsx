import { useState, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Weight, 
  Ruler, 
  MessageCircle, 
  Sparkles, 
  Activity,
  Heart,
  AlertCircle,
  TrendingDown,
  User,
  Send,
  Target,
  CheckCircle2
} from 'lucide-react';

type HealthStatus = 'Underweight' | 'Normal' | 'Overweight' | 'Obese' | null;
type Tab = 'home' | 'profile' | 'feedback';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [weight, setWeight] = useState<string>('75');
  const [height, setHeight] = useState<string>('175');
  const [showResult, setShowResult] = useState(false);
  const [goal, setGoal] = useState<string>('Weight Loss');
  const [feedback, setFeedback] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const bmiData = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h) return null;
    
    const bmiValue = w / ((h / 100) * (h / 100));
    const roundedBmi = Math.round(bmiValue * 10) / 10;
    
    let status: HealthStatus = null;
    let color = '';
    let textColor = '';
    let message = '';
    let recommendations = [];
    let progress = 0; 

    if (bmiValue < 18.5) {
      status = 'Underweight';
      color = 'bg-blue-400';
      textColor = 'text-blue-400';
      message = 'You are currently below the recommended weight for your height.';
      recommendations = ['Increase caloric intake', 'Strength training'];
      progress = (bmiValue / 18.5) * 25; 
    } else if (bmiValue < 25) {
      status = 'Normal';
      color = 'bg-emerald-400';
      textColor = 'text-emerald-400';
      message = 'Your weight is in the healthy range. Great job!';
      recommendations = ['Maintain lifestyle', 'Regular checkups'];
      progress = 25 + ((bmiValue - 18.5) / 6.5) * 50;
    } else if (bmiValue < 30) {
      status = 'Overweight';
      color = 'bg-orange-400';
      textColor = 'text-indigo-400';
      message = 'Your BMI indicates potential joint strain and cardiovascular risk.';
      recommendations = ['Increase cardio', 'Caloric deficit'];
      progress = 75 + ((bmiValue - 25) / 5) * 15;
    } else {
      status = 'Obese';
      color = 'bg-rose-400';
      textColor = 'text-rose-400';
      message = 'Your weight is significantly higher than recommended.';
      recommendations = ['Medical consultation', 'Active lifestyle'];
      progress = 90 + Math.min(((bmiValue - 30) / 10) * 10, 10);
    }

    return { value: roundedBmi, status, color, textColor, message, recommendations, progress };
  }, [weight, height]);

  const circleLength = 2 * Math.PI * 60;
  const dashOffset = bmiData ? circleLength - (bmiData.progress / 100) * circleLength : circleLength;

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedback('');
    }, 3000);
  };

  return (
    <div className="w-full h-full bg-[#0a0a0c] flex items-center justify-center p-4 font-sans overflow-hidden relative">
      {/* Mesh Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-rose-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      {/* iOS Device Mockup */}
      <div className="relative w-full max-w-[360px] h-full max-h-[720px] bg-black/40 backdrop-blur-3xl rounded-[50px] border-[6px] border-white/10 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full flex items-center justify-center z-50">
          <div className="w-2 h-2 bg-indigo-400 rounded-full ml-auto mr-4 animate-pulse"></div>
        </div>

        {/* Top Header */}
        <header className="pt-14 px-8 pb-6 flex justify-between items-start">
          <div>
            <h1 className="text-white text-3xl font-bold tracking-tight">
              {activeTab === 'home' ? 'Health AI' : 
               activeTab === 'profile' ? 'Profile' : 'Feedback'}
            </h1>
            <p className="text-white/50 text-sm mt-1 italic font-light">iOS 26.5 Edition</p>
          </div>
          {activeTab === 'profile' && (
            <div className="w-10 h-10 rounded-full border border-white/10 p-1">
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-indigo-500 to-rose-500" />
            </div>
          )}
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-32">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                {!showResult ? (
                  <div className="space-y-6">
                    <div className="glass-card rounded-3xl p-5">
                      <div className="flex justify-between items-end mb-4">
                        <div className="flex items-center gap-2">
                          <Weight className="w-4 h-4 text-white/50" />
                          <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">Weight</span>
                        </div>
                        <div className="flex items-end">
                          <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="0"
                            className="bg-transparent text-white text-2xl font-medium w-16 text-right focus:outline-none placeholder:text-white/20"
                          />
                          <span className="text-xs text-rose-400 ml-1 font-bold">kg</span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: weight ? `${Math.min(parseFloat(weight), 150) / 1.5}%` : '0%' }}
                          className="h-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" 
                        />
                      </div>
                    </div>

                    <div className="glass-card rounded-3xl p-5">
                      <div className="flex justify-between items-end mb-4">
                        <div className="flex items-center gap-2">
                          <Ruler className="w-4 h-4 text-white/50" />
                          <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">Height</span>
                        </div>
                        <div className="flex items-end">
                          <input
                            type="number"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            placeholder="0"
                            className="bg-transparent text-white text-2xl font-medium w-16 text-right focus:outline-none placeholder:text-white/20"
                          />
                          <span className="text-xs text-indigo-400 ml-1 font-bold">cm</span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: height ? `${Math.min(parseFloat(height), 220) / 2.2}%` : '0%' }}
                          className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
                        />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={!weight || !height}
                      onClick={() => setShowResult(true)}
                      className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 mt-8 disabled:opacity-20 transition-all shadow-xl"
                    >
                      Analyze Biometrics
                      <Sparkles className="w-4 h-4 fill-black" />
                    </motion.button>
                  </div>
                ) : (
                  <div className="space-y-8 pt-4">
                    <div className="flex flex-col items-center">
                      <div className="relative w-40 h-40 flex items-center justify-center">
                        <svg className="absolute w-full h-full transform -rotate-90 filter drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                          <circle cx="80" cy="80" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                          <motion.circle 
                            cx="80" cy="80" r="60" 
                            stroke="currentColor" strokeWidth="8" fill="transparent" 
                            strokeDasharray={circleLength}
                            initial={{ strokeDashoffset: circleLength }}
                            animate={{ strokeDashoffset: dashOffset }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={bmiData?.textColor}
                          />
                        </svg>
                        <div className="text-center">
                          <span className="text-white text-4xl font-bold block">{bmiData?.value}</span>
                          <span className={`text-[10px] uppercase font-bold tracking-widest ${bmiData?.textColor}`}>
                            {bmiData?.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-white/40 text-xs text-center mt-6 px-4 leading-relaxed font-light">
                        {bmiData?.message}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {bmiData?.recommendations.map((rec, i) => (
                        <motion.div
                          key={rec}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * i }}
                          className="glass-card rounded-2xl p-4 flex items-center justify-between"
                        >
                          <span className="text-white/80 text-sm font-medium">{rec}</span>
                          <div className={`w-1.5 h-1.5 rounded-full ${bmiData?.color}`} />
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="relative bg-gradient-to-br from-indigo-600 to-rose-600 rounded-[35px] p-6 overflow-hidden shadow-2xl"
                    >
                      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
                      <div className="relative z-10">
                        <div className="bg-black/20 w-max px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-tighter mb-2">
                          Premium Guide
                        </div>
                        <h2 className="text-white text-xl font-bold leading-tight mb-1">Lose Weight in 60 Days</h2>
                        <p className="text-white/80 text-xs mb-5">Achieve your dream body with AI-powered personalized protocols.</p>
                        <a 
                          href="https://wa.me/919922392648" 
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between bg-white text-black rounded-2xl p-3 no-underline group active:scale-95 transition-transform"
                        >
                          <div className="flex flex-col">
                            <span className="text-[9px] uppercase font-black text-indigo-600 leading-none mb-1">WhatsApp Guidance</span>
                            <span className="text-sm font-bold tracking-tight">+91 9922392648</span>
                          </div>
                          <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-inner">
                            <MessageCircle size={20} fill="white" />
                          </div>
                        </a>
                      </div>
                    </motion.div>

                    <button 
                      onClick={() => setShowResult(false)}
                      className="w-full py-4 text-white/40 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
                    >
                      Start New Scan
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="glass-card rounded-[2.5rem] p-6">
                  <h3 className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-4">Current Biometrics</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                      <span className="text-white/60 text-sm">Height</span>
                      <span className="text-white font-semibold">{height} cm</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Weight</span>
                      <span className="text-white font-semibold">{weight} kg</span>
                    </div>
                  </div>
                </div>

                <div className="glass-card rounded-[2.5rem] p-6">
                  <h3 className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-4">Health Goal</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {['Weight Loss', 'Muscle Gain', 'Endurance', 'Flexibility'].map((g) => (
                      <button
                        key={g}
                        onClick={() => setGoal(g)}
                        className={`py-3 px-4 rounded-2xl border transition-all text-xs font-bold ${
                          goal === g 
                            ? 'bg-white text-black border-white' 
                            : 'bg-white/5 border-white/10 text-white/40'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-[2.5rem] p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
                    <Target className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Overall Progress</h4>
                    <p className="text-white/40 text-xs mt-0.5">84% to your next milestone</p>
                  </div>
                </div>

                <button 
                  onClick={() => setActiveTab('home')}
                  className="w-full glass-card py-4 rounded-2xl text-white/80 font-bold text-sm"
                >
                  Edit Input Values
                </button>
              </motion.div>
            )}

            {activeTab === 'feedback' && (
              <motion.div
                key="feedback"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {!feedbackSubmitted ? (
                  <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                    <div className="glass-card rounded-[2.5rem] p-6">
                      <h3 className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-4 italic">Help us improve</h3>
                      <p className="text-white/80 text-sm mb-4 font-light leading-relaxed">
                        Encountered an issue or have a feature suggestion? Our AI evolution depends on your input.
                      </p>
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Share your thoughts..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 min-h-[120px] transition-all"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={!feedback.trim()}
                      className="w-full bg-gradient-to-r from-indigo-500 to-rose-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-20 shadow-xl active:scale-95 transition-all"
                    >
                      Submit Evaluation
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Signal Received</h3>
                    <p className="text-white/40 text-sm italic font-light">Thank you for contributing to the collective intelligence.</p>
                  </motion.div>
                )}

                <div className="glass-card rounded-[2.5rem] p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 text-rose-400" />
                    <span className="text-white/80 text-sm font-medium">Report Critical Bug</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingDown className="w-4 h-4 text-indigo-400" />
                    <span className="text-white/80 text-sm font-medium">Feature Request</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Tab Bar */}
        <div className="absolute bottom-0 w-full bg-black/60 backdrop-blur-xl border-t border-white/5 px-8 pt-5 pb-8 flex justify-between items-center pointer-events-auto">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-indigo-400 scale-110' : 'text-white/20'}`}
          >
            <Activity className="w-6 h-6" />
            <span className="text-[8px] font-black uppercase tracking-tighter">Scan</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-indigo-400 scale-110' : 'text-white/20'}`}
          >
            <User className="w-6 h-6" />
            <span className="text-[8px] font-black uppercase tracking-tighter">Profile</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('feedback')}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'feedback' ? 'text-indigo-400 scale-110' : 'text-white/20'}`}
          >
            <MessageCircle className="w-6 h-6 text-rose-400" />
            <span className="text-[8px] font-black uppercase tracking-tighter">Help</span>
          </button>
          
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/20 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
