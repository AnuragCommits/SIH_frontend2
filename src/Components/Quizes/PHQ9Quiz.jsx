import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Heart, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const PHQ9Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  const questions = [
    {
      id: 1,
      text: "Little interest or pleasure in doing things",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 2,
      text: "Feeling down, depressed, or hopeless",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 3,
      text: "Trouble falling or staying asleep, or sleeping too much",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 4,
      text: "Feeling tired or having little energy",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 5,
      text: "Poor appetite or overeating",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 6,
      text: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 7,
      text: "Trouble concentrating on things, such as reading the newspaper or watching television",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 8,
      text: "Moving or speaking so slowly that other people could have noticed. Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
      description: "How often have you been bothered by this over the past 2 weeks?"
    },
    {
      id: 9,
      text: "Thoughts that you would be better off dead, or of hurting yourself",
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
        level: "Minimal Depression",
        description: "Your responses suggest minimal or no depression symptoms.",
        recommendation: "Continue maintaining good mental health practices. Consider wellness resources for prevention.",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      };
    } else if (score >= 5 && score <= 9) {
      return {
        level: "Mild Depression",
        description: "Your responses suggest mild depression symptoms that may benefit from support.",
        recommendation: "Consider speaking with a counselor or using self-help resources. Monitor your symptoms.",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200"
      };
    } else if (score >= 10 && score <= 14) {
      return {
        level: "Moderate Depression",
        description: "Your responses suggest moderate depression symptoms that warrant professional attention.",
        recommendation: "We recommend scheduling an appointment with a mental health professional for proper evaluation and support.",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200"
      };
    } else if (score >= 15 && score <= 19) {
      return {
        level: "Moderately Severe Depression",
        description: "Your responses suggest moderately severe depression symptoms requiring professional care.",
        recommendation: "Please consider scheduling an appointment with a mental health professional soon. Support is available.",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      };
    } else {
      return {
        level: "Severe Depression",
        description: "Your responses suggest severe depression symptoms that require immediate professional attention.",
        recommendation: "Please reach out to a mental health professional or crisis helpline immediately. You don't have to face this alone.",
        color: "text-red-700",
        bgColor: "bg-red-50",
        borderColor: "border-red-300"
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="mb-6">
              <Heart className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-800 mb-2">PHQ-9 Depression Screening</h1>
              <p className="text-gray-600">Patient Health Questionnaire - 9 Item</p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-blue-800 mb-3">About This Assessment:</h3>
              <ul className="space-y-2 text-blue-700 text-sm">
                <li>• Takes approximately 2-3 minutes to complete</li>
                <li>• Based on the last 2 weeks of your experience</li>
                <li>• Completely confidential and secure</li>
                <li>• Used by healthcare professionals worldwide</li>
                <li>• Not a substitute for professional diagnosis</li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-amber-800 text-sm">
                    <strong>Important:</strong> This screening tool is for educational purposes and initial assessment only.
                    If you're experiencing thoughts of self-harm, please contact emergency services or a crisis helpline immediately.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setIsStarted(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2"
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Assessment Complete</h2>
              <p className="text-gray-600">Here are your results based on the PHQ-9 screening</p>
            </div>

            <div className={`${interpretation.bgColor} ${interpretation.borderColor} border-2 rounded-xl p-6 mb-8`}>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-gray-800 mb-2">{score}/27</div>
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

            {score >= 1 && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
                <h4 className="font-semibold text-blue-800 mb-3">Available Support Resources:</h4>
                <div className="space-y-3 text-blue-700">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Book confidential counseling appointment</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Access psychoeducational resources</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Connect with peer support community</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Try guided relaxation and wellness tools</span>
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
                {/* <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200">
                  Book Counseling
                </button> */}
                <Link
                  to="/counseling"
                  className="flex items-center justify-center flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                >
                  Book Counseling
                </Link>
                <Link className=" flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                  to="/assessment"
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-gray-200 h-2">
            <div
              className="bg-blue-600 h-2 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-blue-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-gray-500">PHQ-9 Assessment</span>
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
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
              >
                <span>{currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Emergency Notice */}
        {currentQuestion === 8 && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-red-800 mb-1">Crisis Support Available</h4>
                <p className="text-red-700 text-sm">
                  If you're having thoughts of self-harm, please reach out for immediate help.
                  Emergency services: 102 | Student Crisis Helpline: Available 24/7
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PHQ9Quiz;