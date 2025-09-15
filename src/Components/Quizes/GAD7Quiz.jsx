import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Brain, AlertCircle, CheckCircle} from 'lucide-react';
import { Link } from 'react-router-dom';

const GAD7Assessment = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const questions = [
    {
      id: 1,
      text: "Feeling nervous, anxious, or on edge",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 2,
      text: "Not being able to stop or control worrying",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 3,
      text: "Worrying too much about different things",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 4,
      text: "Trouble relaxing",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 5,
      text: "Being so restless that it's hard to sit still",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 6,
      text: "Becoming easily annoyed or irritable",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 7,
      text: "Feeling afraid as if something awful might happen",
      description: "How often have you been bothered by this over the past 2 weeks?"
    }
  ];

  const options = [
    { value: 0, label: "Not at all", color: "bg-green-100 border-green-300 text-green-800" },
    { value: 1, label: "Several days", color: "bg-yellow-100 border-yellow-300 text-yellow-800" },
    { value: 2, label: "More than half the days", color: "bg-orange-100 border-orange-300 text-orange-800" },
    { value: 3, label: "Nearly every day", color: "bg-red-100 border-red-300 text-red-800" }
  ];

  const calculateScore = () => {
    return Object.values(answers).reduce((sum, value) => sum + value, 0);
  };

  const getScoreInterpretation = (score) => {
    if (score >= 0 && score <= 4) {
      return {
        level: "Minimal Anxiety",
        description: "Your responses suggest minimal anxiety symptoms.",
        recommendation: "Continue current wellness practices. Consider stress management techniques for prevention.",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      };
    } else if (score >= 5 && score <= 9) {
      return {
        level: "Mild Anxiety",
        description: "Your responses suggest mild anxiety symptoms.",
        recommendation: "Consider relaxation techniques, mindfulness practices, or speaking with a counselor.",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200"
      };
    } else if (score >= 10 && score <= 14) {
      return {
        level: "Moderate Anxiety",
        description: "Your responses suggest moderate anxiety symptoms that may benefit from professional support.",
        recommendation: "Consider scheduling an appointment with a mental health professional for coping strategies and support.",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200"
      };
    } else {
      return {
        level: "Severe Anxiety",
        description: "Your responses suggest severe anxiety symptoms that warrant professional attention.",
        recommendation: "We recommend scheduling an appointment with a mental health professional for comprehensive evaluation and treatment.",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      };
    }
  };

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [currentQuestion]: value });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setIsStarted(false);
  };

  // Start Screen
  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <Brain className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-800 mb-2">GAD-7 Anxiety Screening</h1>
              <p className="text-gray-600">Generalized Anxiety Disorder Scale</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-purple-800 mb-3">About This Assessment:</h3>
              <ul className="space-y-2 text-purple-700 text-sm">
                <li>• Takes approximately 2-3 minutes to complete</li>
                <li>• 7 questions total</li>
                <li>• Based on the last 2 weeks of your experience</li>
                <li>• Completely confidential and secure</li>
                <li>• Widely used by healthcare professionals</li>
                <li>• Not a substitute for professional diagnosis</li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-amber-800 text-sm">
                    <strong>Important:</strong> This screening tool is for educational purposes and initial assessment only.
                    It is designed to help identify symptoms of anxiety that may warrant further evaluation.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setIsStarted(true)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Begin Assessment</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="text-xs text-gray-500">
                By proceeding, you acknowledge that this is a screening tool and not a medical diagnosis.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (showResults) {
    const score = calculateScore();
    const interpretation = getScoreInterpretation(score);

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Assessment Complete</h2>
              <p className="text-gray-600">Here are your GAD-7 anxiety screening results</p>
            </div>

            <div className={`${interpretation.bgColor} ${interpretation.borderColor} border-2 rounded-xl p-6 mb-8`}>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-gray-800 mb-2">{score}/21</div>
                <div className={`text-xl font-semibold ${interpretation.color}`}>
                  {interpretation.level}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">What this means:</h4>
                  <p className="text-gray-700">{interpretation.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Recommended next steps:</h4>
                  <p className="text-gray-700">{interpretation.recommendation}</p>
                </div>
              </div>
            </div>

            {score >= 5 && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-8">
                <h4 className="font-semibold text-purple-800 mb-3">Anxiety Management Resources:</h4>
                <div className="space-y-3 text-purple-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span>Deep breathing and relaxation exercises</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span>Mindfulness and meditation techniques</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span>Professional counseling services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span>Cognitive behavioral therapy resources</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    <span>Peer support groups for anxiety</span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <button
                onClick={resetQuiz}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
              >
                Let’s Talk Together
              </button>

              <div className="flex space-x-4">
                <Link
                  to="/counseling"
                  className="flex justify-center items-center flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200 "
                >
                  Book Counseling
                </Link>

                <Link
                  to="/assessment"
                  className="flex justify-center items-center flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                >
                  Explore Resources
                </Link>

              </div>
            </div>

            <div className="mt-6 text-xs text-gray-500 text-center">
              Remember: This assessment is not a substitute for professional medical advice, diagnosis, or treatment.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Questions
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-gray-200 h-2">
            <div
              className="bg-purple-600 h-2 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-purple-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-gray-500">GAD-7 Assessment</span>
            </div>
            <h2 className="text-xl font-bold text-gray-800">
              {question.text}
            </h2>
            <p className="text-gray-600 mt-2">{question.description}</p>
          </div>

          {/* Answer Options */}
          <div className="p-6">
            <div className="space-y-3">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 hover:shadow-md ${answers[currentQuestion] === option.value
                    ? `${option.color} border-opacity-80 shadow-md`
                    : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${answers[currentQuestion] === option.value
                      ? 'bg-current border-current'
                      : 'border-gray-400'
                      }`}>
                      {answers[currentQuestion] === option.value && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                      )}
                    </div>
                    <span className="font-medium">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${currentQuestion === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
                  }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                onClick={nextQuestion}
                disabled={answers[currentQuestion] === undefined}
                className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-colors duration-200 ${answers[currentQuestion] !== undefined
                  ? 'bg-purple-600 hover:bg-purple-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
              >
                <span>{currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GAD7Assessment;


//2nd

// import React, { useState } from 'react';
// import { ChevronRight, ChevronLeft, Brain, AlertCircle, CheckCircle} from 'lucide-react';

// const GAD7Assessment = () => {
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [showResults, setShowResults] = useState(false);
//   const [isStarted, setIsStarted] = useState(false);

//   const questions = [
//     {
//       id: 1,
//       text: "Feeling nervous, anxious, or on edge",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     },
//     {
//       id: 2,
//       text: "Not being able to stop or control worrying",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     },
//     {
//       id: 3,
//       text: "Worrying too much about different things",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     },
//     {
//       id: 4,
//       text: "Trouble relaxing",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     },
//     {
//       id: 5,
//       text: "Being so restless that it's hard to sit still",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     },
//     {
//       id: 6,
//       text: "Becoming easily annoyed or irritable",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     },
//     {
//       id: 7,
//       text: "Feeling afraid as if something awful might happen",
//       description: "How often have you been bothered by this over the past 2 weeks?"
//     }
//   ];

//   const options = [
//     { value: 0, label: "Not at all", color: "from-emerald-400 to-green-500", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-400/30" },
//     { value: 1, label: "Several days", color: "from-amber-400 to-yellow-500", bgColor: "bg-amber-500/10", borderColor: "border-amber-400/30" },
//     { value: 2, label: "More than half the days", color: "from-orange-400 to-red-500", bgColor: "bg-orange-500/10", borderColor: "border-orange-400/30" },
//     { value: 3, label: "Nearly every day", color: "from-red-500 to-rose-600", bgColor: "bg-red-500/10", borderColor: "border-red-400/30" }
//   ];

//   const calculateScore = () => {
//     return Object.values(answers).reduce((sum, value) => sum + value, 0);
//   };

//   const getScoreInterpretation = (score) => {
//     if (score >= 0 && score <= 4) {
//       return {
//         level: "Minimal Anxiety",
//         description: "Your responses suggest minimal anxiety symptoms.",
//         recommendation: "Continue current wellness practices. Consider stress management techniques for prevention.",
//         color: "text-emerald-400",
//         bgColor: "from-emerald-500/20 to-green-500/20",
//         borderColor: "border-emerald-400/30",
//         icon: "✨"
//       };
//     } else if (score >= 5 && score <= 9) {
//       return {
//         level: "Mild Anxiety",
//         description: "Your responses suggest mild anxiety symptoms.",
//         recommendation: "Consider relaxation techniques, mindfulness practices, or speaking with a counselor.",
//         color: "text-amber-400",
//         bgColor: "from-amber-500/20 to-yellow-500/20",
//         borderColor: "border-amber-400/30",
//         icon: "🌱"
//       };
//     } else if (score >= 10 && score <= 14) {
//       return {
//         level: "Moderate Anxiety",
//         description: "Your responses suggest moderate anxiety symptoms that may benefit from professional support.",
//         recommendation: "Consider scheduling an appointment with a mental health professional for coping strategies and support.",
//         color: "text-orange-400",
//         bgColor: "from-orange-500/20 to-red-500/20",
//         borderColor: "border-orange-400/30",
//         icon: "🎯"
//       };
//     } else {
//       return {
//         level: "Severe Anxiety",
//         description: "Your responses suggest severe anxiety symptoms that warrant professional attention.",
//         recommendation: "We recommend scheduling an appointment with a mental health professional for comprehensive evaluation and treatment.",
//         color: "text-red-400",
//         bgColor: "from-red-500/20 to-rose-500/20",
//         borderColor: "border-red-400/30",
//         icon: "🚨"
//       };
//     }
//   };

//   const handleAnswer = (value) => {
//     setAnswers({ ...answers, [currentQuestion]: value });
//   };

//   const nextQuestion = () => {
//     if (currentQuestion < questions.length - 1) {
//       setCurrentQuestion(currentQuestion + 1);
//     } else {
//       setShowResults(true);
//     }
//   };

//   const prevQuestion = () => {
//     if (currentQuestion > 0) {
//       setCurrentQuestion(currentQuestion - 1);
//     }
//   };

//   const resetQuiz = () => {
//     setCurrentQuestion(0);
//     setAnswers({});
//     setShowResults(false);
//     setIsStarted(false);
//   };

//   // Start Screen
//   if (!isStarted) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
//         <div className="max-w-4xl mx-auto">
//           <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 overflow-hidden">
//             <div className="p-8 sm:p-12 text-center">
//               <div className="mb-8">
//                 <div className="relative inline-flex items-center justify-center mb-6">
//                   <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
//                   <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full">
//                     <Brain className="w-12 h-12 text-white" />
//                   </div>
//                 </div>
//                 <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-4">
//                   GAD-7 Anxiety Screening
//                 </h1>
//                 <p className="text-xl text-white/80">Generalized Anxiety Disorder Assessment</p>
//                 <div className="flex items-center justify-center mt-3 text-purple-300">
//                   <div className="w-1 h-1 bg-purple-400 rounded-full mr-2"></div>
//                   <span className="text-sm">Evidence-based mental health screening</span>
//                 </div>
//               </div>

//               <div className="bg-gradient-to-br from-purple-800/40 to-indigo-800/40 backdrop-blur-sm rounded-2xl p-8 mb-8 text-left border border-white/10">
//                 <h3 className="font-bold text-2xl text-white mb-6 flex items-center">
//                   <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-3 animate-pulse"></div>
//                   About This Assessment
//                 </h3>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   {[
//                     "Takes 2-3 minutes to complete",
//                     "7 evidence-based questions",
//                     "Based on past 2 weeks",
//                     "Completely confidential",
//                     "Used by healthcare professionals",
//                     "Initial screening tool only"
//                   ].map((item, index) => (
//                     <div key={index} className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300">
//                       <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
//                       <span className="text-white/90">{item}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-2xl p-6 mb-8 backdrop-blur-sm">
//                 <div className="flex items-start space-x-4">
//                   <div className="p-2 bg-amber-400/20 rounded-lg">
//                     <AlertCircle className="w-6 h-6 text-amber-300" />
//                   </div>
//                   <div className="text-left flex-1">
//                     <h4 className="font-bold text-amber-200 mb-2">Important Notice</h4>
//                     <p className="text-amber-100/90 leading-relaxed">
//                       This screening tool is for educational purposes and initial assessment only.
//                       It helps identify anxiety symptoms that may warrant further professional evaluation.
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-4">
//                 <button
//                   onClick={() => setIsStarted(true)}
//                   className="group w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center space-x-3"
//                 >
//                   <span className="text-lg">Begin Assessment</span>
//                   <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
//                 </button>

//                 <div className="text-sm text-white/50 max-w-md mx-auto">
//                   By proceeding, you acknowledge that this is a screening tool and not a medical diagnosis.
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Results Screen
//   if (showResults) {
//     const score = calculateScore();
//     const interpretation = getScoreInterpretation(score);

//     return (
//       <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
//         <div className="max-w-5xl mx-auto">
//           <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 overflow-hidden">
//             <div className="p-8 sm:p-12">
//               <div className="text-center mb-10">
//                 <div className="relative inline-flex items-center justify-center mb-6">
//                   <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
//                   <div className="relative bg-gradient-to-r from-emerald-500 to-green-500 p-4 rounded-full">
//                     <CheckCircle className="w-12 h-12 text-white" />
//                   </div>
//                 </div>
//                 <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-3">
//                   Assessment Complete
//                 </h2>
//                 <p className="text-xl text-white/80">Your GAD-7 anxiety screening results</p>
//               </div>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
//                 <div className={`bg-gradient-to-br ${interpretation.bgColor} backdrop-blur-sm border ${interpretation.borderColor} rounded-2xl p-8 hover:scale-[1.02] transition-all duration-300`}>
//                   <div className="text-center">
//                     <div className="text-6xl mb-4">{interpretation.icon}</div>
//                     <div className="relative inline-flex items-center justify-center mb-4">
//                       <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 p-1">
//                         <div className="w-full h-full rounded-full bg-slate-900/80 flex items-center justify-center">
//                           <span className="font-mono text-3xl font-bold text-white">{score}</span>
//                         </div>
//                       </div>
//                       <div className="absolute -bottom-3 text-white/60 text-sm font-medium">out of 21</div>
//                     </div>
//                     <div className={`text-2xl font-bold ${interpretation.color} mb-2`}>
//                       {interpretation.level}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="space-y-6">
//                   <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
//                     <h4 className="font-bold text-white mb-3 flex items-center">
//                       <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-3"></div>
//                       What this means
//                     </h4>
//                     <p className="text-white/80 leading-relaxed">{interpretation.description}</p>
//                   </div>

//                   <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
//                     <h4 className="font-bold text-white mb-3 flex items-center">
//                       <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3"></div>
//                       Recommended next steps
//                     </h4>
//                     <p className="text-white/80 leading-relaxed">{interpretation.recommendation}</p>
//                   </div>
//                 </div>
//               </div>

//               {score >= 5 && (
//                 <div className="bg-gradient-to-r from-purple-800/40 to-indigo-800/40 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8 mb-8">
//                   <h4 className="font-bold text-2xl text-purple-200 mb-6 flex items-center">
//                     <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3 animate-pulse"></div>
//                     Anxiety Management Resources
//                   </h4>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                     {[
//                       { icon: "🫁", text: "Deep breathing and relaxation exercises" },
//                       { icon: "🧘", text: "Mindfulness and meditation techniques" },
//                       { icon: "👩‍⚕️", text: "Professional counseling services" },
//                       { icon: "🧠", text: "Cognitive behavioral therapy resources" },
//                       { icon: "👥", text: "Peer support groups for anxiety" },
//                       { icon: "📚", text: "Educational materials and self-help guides" }
//                     ].map((resource, index) => (
//                       <div key={index} className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10">
//                         <div className="text-2xl">{resource.icon}</div>
//                         <span className="text-purple-100 flex-1">{resource.text}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               <div className="space-y-4">
//                 <button
//                   onClick={resetQuiz}
//                   className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
//                 >
//                   Take Assessment Again
//                 </button>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   <button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
//                     Book Counseling
//                   </button>
//                   <button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
//                     Explore Resources
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-8 text-xs text-white/50 text-center max-w-2xl mx-auto">
//                 Remember: This assessment is not a substitute for professional medical advice, diagnosis, or treatment.
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Quiz Questions
//   const progress = ((currentQuestion + 1) / questions.length) * 100;
//   const question = questions[currentQuestion];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-4 sm:p-6">
//       <div className="max-w-4xl mx-auto">
//         <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 overflow-hidden">
//           {/* Progress Bar */}
//           <div className="relative h-3 bg-white/10">
//             <div
//               className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-500 ease-out rounded-r-full"
//               style={{ width: `${progress}%` }}
//             />
//             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-400/20 to-pink-500/20 animate-pulse" />
//           </div>

//           {/* Header */}
//           <div className="p-8 border-b border-white/10">
//             <div className="flex justify-between items-center mb-4">
//               <div className="flex items-center space-x-3">
//                 <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
//                   <span className="text-white font-bold text-sm">{currentQuestion + 1}</span>
//                 </div>
//                 <span className="text-purple-300 font-medium">
//                   Question {currentQuestion + 1} of {questions.length}
//                 </span>
//               </div>
//               <span className="text-white/60 text-sm bg-white/10 px-3 py-1 rounded-full">GAD-7 Assessment</span>
//             </div>
//             <h2 className="text-3xl font-bold text-white mb-3 leading-tight">
//               {question.text}
//             </h2>
//             <p className="text-white/70 text-lg">{question.description}</p>
//           </div>

//           {/* Answer Options */}
//           <div className="p-8">
//             <div className="space-y-4">
//               {options.map((option, index) => (
//                 <button
//                   key={option.value}
//                   onClick={() => handleAnswer(option.value)}
//                   className={`group w-full p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:shadow-lg transform hover:scale-[1.01] ${
//                     answers[currentQuestion] === option.value
//                       ? `bg-gradient-to-r ${option.color} shadow-xl scale-[1.01] border-white/30`
//                       : `${option.bgColor} ${option.borderColor} hover:bg-white/10 hover:border-white/20`
//                   }`}
//                   style={{ animationDelay: `${index * 100}ms` }}
//                 >
//                   <div className="flex items-center space-x-4">
//                     <div className="relative">
//                       <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all duration-300 ${
//                         answers[currentQuestion] === option.value
//                           ? 'border-white bg-white'
//                           : 'border-white/40 group-hover:border-white/60'
//                       }`}>
//                         {answers[currentQuestion] === option.value && (
//                           <div className="w-3 h-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full m-0.5"></div>
//                         )}
//                       </div>
//                     </div>
//                     <div className="flex-1">
//                       <div className={`font-bold text-lg ${
//                         answers[currentQuestion] === option.value ? 'text-white' : 'text-white/90'
//                       }`}>
//                         {option.label}
//                       </div>
//                       <div className={`text-sm ${
//                         answers[currentQuestion] === option.value ? 'text-white/80' : 'text-white/60'
//                       }`}>
//                         Score: {option.value}
//                       </div>
//                     </div>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Navigation */}
//           <div className="p-8 border-t border-white/10 bg-gradient-to-r from-slate-800/40 to-slate-900/40">
//             <div className="flex justify-between items-center">
//               <button
//                 onClick={prevQuestion}
//                 disabled={currentQuestion === 0}
//                 className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
//                   currentQuestion === 0
//                     ? 'text-white/30 cursor-not-allowed'
//                     : 'text-white/80 hover:text-white hover:bg-white/10 transform hover:scale-105'
//                 }`}
//               >
//                 <ChevronLeft className="w-5 h-5" />
//                 <span>Previous</span>
//               </button>

//               <div className="flex space-x-2">
//                 {questions.map((_, index) => (
//                   <div
//                     key={index}
//                     className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                       index === currentQuestion
//                         ? 'bg-gradient-to-r from-purple-400 to-pink-500 scale-125'
//                         : index < currentQuestion
//                         ? 'bg-gradient-to-r from-emerald-400 to-green-500'
//                         : 'bg-white/20'
//                     }`}
//                   />
//                 ))}
//               </div>

//               <button
//                 onClick={nextQuestion}
//                 disabled={answers[currentQuestion] === undefined}
//                 className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
//                   answers[currentQuestion] !== undefined
//                     ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
//                     : 'bg-white/20 text-white/40 cursor-not-allowed'
//                 }`}
//               >
//                 <span>{currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}</span>
//                 <ChevronRight className="w-5 h-5" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GAD7Assessment;