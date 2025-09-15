import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
const GHQ12Assessment = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const questions = [
    { id: 1, text: "Been able to concentrate on whatever you're doing?", description: "Have you recently:" },
    { id: 2, text: "Lost much sleep over worry?", description: "Have you recently:" },
    { id: 3, text: "Felt that you were playing a useful part in things?", description: "Have you recently:" },
    { id: 4, text: "Felt capable of making decisions about things?", description: "Have you recently:" },
    { id: 5, text: "Felt constantly under strain?", description: "Have you recently:" },
    { id: 6, text: "Felt you couldn't overcome your difficulties?", description: "Have you recently:" },
    { id: 7, text: "Been able to enjoy your normal day-to-day activities?", description: "Have you recently:" },
    { id: 8, text: "Been able to face up to problems?", description: "Have you recently:" },
    { id: 9, text: "Been feeling unhappy or depressed?", description: "Have you recently:" },
    { id: 10, text: "Been losing confidence in yourself?", description: "Have you recently:" },
    { id: 11, text: "Been thinking of yourself as a worthless person?", description: "Have you recently:" },
    { id: 12, text: "Been feeling reasonably happy, all things considered?", description: "Have you recently:" }
  ];

  const options = [
    { value: 0, label: "Better than usual", color: "bg-green-100 border-green-300 text-green-800" },
    { value: 1, label: "Same as usual", color: "bg-blue-100 border-blue-300 text-blue-800" },
    { value: 2, label: "Less than usual", color: "bg-orange-100 border-orange-300 text-orange-800" },
    { value: 3, label: "Much less than usual", color: "bg-red-100 border-red-300 text-red-800" }
  ];

  // Alternative scoring method (GHQ method: 0-0-1-1)
  const calculateGHQScore = () => {
    return Object.values(answers).reduce((sum, value) => {
      return sum + (value >= 2 ? 1 : 0); // 0,1 = 0 points; 2,3 = 1 point
    }, 0);
  };

  // Likert scoring method (0-1-2-3)
  const calculateLikertScore = () => {
    return Object.values(answers).reduce((sum, value) => sum + value, 0);
  };

  const getScoreInterpretation = (ghqScore, likertScore) => {
    // Using GHQ scoring method (0-12 scale)
    if (ghqScore >= 0 && ghqScore <= 2) {
      return {
        level: "Low Psychological Distress",
        description: "Your responses suggest good mental health with minimal psychological distress.",
        recommendation: "Continue maintaining healthy lifestyle practices. Consider wellness resources for continued wellbeing.",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      };
    } else if (ghqScore >= 3 && ghqScore <= 4) {
      return {
        level: "Mild Psychological Distress",
        description: "Your responses suggest mild psychological distress that may benefit from attention.",
        recommendation: "Consider stress management techniques, self-care practices, or speaking with a counselor for support.",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200"
      };
    } else if (ghqScore >= 5 && ghqScore <= 7) {
      return {
        level: "Moderate Psychological Distress",
        description: "Your responses suggest moderate psychological distress that warrants professional attention.",
        recommendation: "We recommend scheduling an appointment with a mental health professional for evaluation and support.",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200"
      };
    } else {
      return {
        level: "Severe Psychological Distress",
        description: "Your responses suggest significant psychological distress that requires professional care.",
        recommendation: "Please consider scheduling an appointment with a mental health professional soon. Comprehensive support is available.",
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
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <Activity className="w-16 h-16 text-teal-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-800 mb-2">GHQ-12 Assessment</h1>
              <p className="text-gray-600">General Health Questionnaire - 12 Item</p>
            </div>
            
            <div className="bg-teal-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-teal-800 mb-3">About This Assessment:</h3>
              <ul className="space-y-2 text-teal-700 text-sm">
                <li>• Takes approximately 3-4 minutes to complete</li>
                <li>• 12 questions covering key areas of mental health</li>
                <li>• Widely used screening tool for psychological wellbeing</li>
                <li>• Based on recent experiences (past few weeks)</li>
                <li>• Completely confidential and secure</li>
                <li>• Validated across diverse populations worldwide</li>
                <li>• Not a substitute for professional diagnosis</li>
              </ul>
            </div>


            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-amber-800 text-sm">
                    <strong>Important:</strong> This screening tool is for educational purposes and initial assessment only. 
                    It provides a quick overview of your current psychological wellbeing and stress levels.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setIsStarted(true)}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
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
    const ghqScore = calculateGHQScore();
    const likertScore = calculateLikertScore();
    const interpretation = getScoreInterpretation(ghqScore, likertScore);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Assessment Complete</h2>
              <p className="text-gray-600">Here are your GHQ-12 mental health screening results</p>
            </div>

            <div className={`${interpretation.bgColor} ${interpretation.borderColor} border-2 rounded-xl p-6 mb-8`}>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-gray-800 mb-2">{ghqScore}/12</div>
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

            {/* Scoring Information */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h4 className="font-semibold text-gray-800 mb-4">Scoring Details:</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 border">
                  <h5 className="font-medium text-gray-700 mb-1">GHQ Score</h5>
                  <div className="text-2xl font-bold text-teal-600">{ghqScore}/12</div>
                  <p className="text-xs text-gray-500 mt-1">Standard GHQ method</p>
                </div>
                <div className="bg-white rounded-lg p-4 border">
                  <h5 className="font-medium text-gray-700 mb-1">Likert Score</h5>
                  <div className="text-2xl font-bold text-blue-600">{likertScore}/36</div>
                  <p className="text-xs text-gray-500 mt-1">Alternative scoring</p>
                </div>
              </div>
            </div>

            {ghqScore >= 3 && (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-8">
                <h4 className="font-semibold text-teal-800 mb-3">Mental Health Support Resources:</h4>
                <div className="space-y-3 text-teal-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Professional counseling and therapy services</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Stress management and relaxation techniques</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Cognitive behavioral therapy resources</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Mindfulness and meditation programs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Peer support and group therapy options</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                    <span>Lifestyle and wellness coaching</span>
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
                <Link className="flex justify-center items-center flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                to="/counseling">
                  Book Counseling
                </Link>
                <Link className="flex justify-center items-center flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                to ="/assessment">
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
  const isCrisisQuestion = currentQuestion === 10; // "worthless person" question

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-gray-200 h-2">
            <div 
              className="bg-teal-600 h-2 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-teal-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-gray-500">GHQ-12</span>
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
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 hover:shadow-md ${
                    answers[currentQuestion] === option.value
                      ? `${option.color} border-opacity-80 shadow-md`
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                      answers[currentQuestion] === option.value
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
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  currentQuestion === 0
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
                className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  answers[currentQuestion] !== undefined
                    ? 'bg-teal-600 hover:bg-teal-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <span>{currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Crisis Notice for Self-Worth Question */}
        {isCrisisQuestion && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-red-800 mb-1">Support Available</h4>
                <p className="text-red-700 text-sm">
                  If you're struggling with feelings of worthlessness or other difficult emotions, 
                  support is available. Student Crisis Helpline: Available 24/7
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GHQ12Assessment;