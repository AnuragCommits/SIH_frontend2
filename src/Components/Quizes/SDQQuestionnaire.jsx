// import React, { useState } from 'react';

// const SDQQuestionnaire = () => {
//   const [currentVersion, setCurrentVersion] = useState('parent');
//   const [responses, setResponses] = useState({});
//   const [showResults, setShowResults] = useState(false);
//   const [participantName, setParticipantName] = useState('');

//   // Questions for each subscale
//   const questions = {
//     parent: [
//       // Emotional Symptoms (items 1-5)
//       { id: 1, subscale: 'emotional', text: 'Your young adult often complains of headaches, stomach-aches or sickness' },
//       { id: 2, subscale: 'emotional', text: 'Your young adult worries a lot' },
//       { id: 3, subscale: 'emotional', text: 'Your young adult is often unhappy, depressed or tearful' },
//       { id: 4, subscale: 'emotional', text: 'Your young adult is nervous in new situations and easily loses confidence' },
//       { id: 5, subscale: 'emotional', text: 'Your young adult has many fears and is easily scared' },
      
//       // Conduct Problems (items 6-10)
//       { id: 6, subscale: 'conduct', text: 'Your young adult often loses their temper' },
//       { id: 7, subscale: 'conduct', text: 'Your young adult generally does as they are told' },
//       { id: 8, subscale: 'conduct', text: 'Your young adult often fights with others or bullies them' },
//       { id: 9, subscale: 'conduct', text: 'Your young adult often lies or cheats' },
//       { id: 10, subscale: 'conduct', text: 'Your young adult steals from home, work, or elsewhere' },
      
//       // Hyperactivity/Inattention (items 11-15)
//       { id: 11, subscale: 'hyperactivity', text: 'Your young adult is restless, overactive, cannot stay still for long' },
//       { id: 12, subscale: 'hyperactivity', text: 'Your young adult is constantly fidgeting or squirming' },
//       { id: 13, subscale: 'hyperactivity', text: 'Your young adult is easily distracted, concentration wanders' },
//       { id: 14, subscale: 'hyperactivity', text: 'Your young adult thinks things out before acting' },
//       { id: 15, subscale: 'hyperactivity', text: 'Your young adult sees tasks through to the end, good attention span' },
      
//       // Peer Problems (items 16-20)
//       { id: 16, subscale: 'peer', text: 'Your young adult tends to play alone' },
//       { id: 17, subscale: 'peer', text: 'Your young adult has at least one good friend' },
//       { id: 18, subscale: 'peer', text: 'Other people generally like your young adult' },
//       { id: 19, subscale: 'peer', text: 'Your young adult is picked on or bullied by others' },
//       { id: 20, subscale: 'peer', text: 'Your young adult gets along better with adults than with people their own age' },
      
//       // Prosocial (items 21-25)
//       { id: 21, subscale: 'prosocial', text: 'Your young adult is considerate of other people\'s feelings' },
//       { id: 22, subscale: 'prosocial', text: 'Your young adult shares readily with others' },
//       { id: 23, subscale: 'prosocial', text: 'Your young adult is helpful if someone is hurt, upset or feeling ill' },
//       { id: 24, subscale: 'prosocial', text: 'Your young adult is kind to younger people' },
//       { id: 25, subscale: 'prosocial', text: 'Your young adult often volunteers to help others' }
//     ],
    
//     mentor: [
//       // Emotional Symptoms (items 1-5)
//       { id: 1, subscale: 'emotional', text: 'This young adult often complains of headaches, stomach-aches or feeling unwell' },
//       { id: 2, subscale: 'emotional', text: 'This young adult appears to worry a lot' },
//       { id: 3, subscale: 'emotional', text: 'This young adult often seems unhappy, depressed or tearful' },
//       { id: 4, subscale: 'emotional', text: 'This young adult is nervous in new situations and easily loses confidence' },
//       { id: 5, subscale: 'emotional', text: 'This young adult has many fears and is easily scared' },
      
//       // Conduct Problems (items 6-10)
//       { id: 6, subscale: 'conduct', text: 'This young adult often loses their temper' },
//       { id: 7, subscale: 'conduct', text: 'This young adult generally follows instructions and rules' },
//       { id: 8, subscale: 'conduct', text: 'This young adult often has conflicts with others or shows aggressive behavior' },
//       { id: 9, subscale: 'conduct', text: 'This young adult often lies or is dishonest' },
//       { id: 10, subscale: 'conduct', text: 'This young adult takes things that are not theirs' },
      
//       // Hyperactivity/Inattention (items 11-15)
//       { id: 11, subscale: 'hyperactivity', text: 'This young adult is restless, overactive, cannot stay still for long' },
//       { id: 12, subscale: 'hyperactivity', text: 'This young adult is constantly fidgeting or squirming' },
//       { id: 13, subscale: 'hyperactivity', text: 'This young adult is easily distracted, concentration wanders' },
//       { id: 14, subscale: 'hyperactivity', text: 'This young adult thinks things out before acting' },
//       { id: 15, subscale: 'hyperactivity', text: 'This young adult sees tasks through to the end, has good attention span' },
      
//       // Peer Problems (items 16-20)
//       { id: 16, subscale: 'peer', text: 'This young adult tends to work or spend time alone' },
//       { id: 17, subscale: 'peer', text: 'This young adult has at least one good friend' },
//       { id: 18, subscale: 'peer', text: 'Other people generally like this young adult' },
//       { id: 19, subscale: 'peer', text: 'This young adult is picked on or bullied by others' },
//       { id: 20, subscale: 'peer', text: 'This young adult gets along better with adults than with peers' },
      
//       // Prosocial (items 21-25)
//       { id: 21, subscale: 'prosocial', text: 'This young adult is considerate of other people\'s feelings' },
//       { id: 22, subscale: 'prosocial', text: 'This young adult shares readily with others' },
//       { id: 23, subscale: 'prosocial', text: 'This young adult is helpful if someone is hurt, upset or feeling ill' },
//       { id: 24, subscale: 'prosocial', text: 'This young adult is kind to younger people' },
//       { id: 25, subscale: 'prosocial', text: 'This young adult often volunteers to help others' }
//     ],
    
//     friend: [
//       // Emotional Symptoms (items 1-5)
//       { id: 1, subscale: 'emotional', text: 'My friend often complains of headaches, stomach-aches or feeling unwell' },
//       { id: 2, subscale: 'emotional', text: 'My friend seems to worry a lot' },
//       { id: 3, subscale: 'emotional', text: 'My friend often seems unhappy, down or tearful' },
//       { id: 4, subscale: 'emotional', text: 'My friend gets nervous in new situations and easily loses confidence' },
//       { id: 5, subscale: 'emotional', text: 'My friend has many fears and is easily scared' },
      
//       // Conduct Problems (items 6-10)
//       { id: 6, subscale: 'conduct', text: 'My friend often loses their temper' },
//       { id: 7, subscale: 'conduct', text: 'My friend generally follows rules and does what they should' },
//       { id: 8, subscale: 'conduct', text: 'My friend often gets into fights or conflicts with others' },
//       { id: 9, subscale: 'conduct', text: 'My friend sometimes lies or isn\'t truthful' },
//       { id: 10, subscale: 'conduct', text: 'My friend takes things that don\'t belong to them' },
      
//       // Hyperactivity/Inattention (items 11-15)
//       { id: 11, subscale: 'hyperactivity', text: 'My friend is restless, very active, can\'t stay still for long' },
//       { id: 12, subscale: 'hyperactivity', text: 'My friend is constantly fidgeting or moving around' },
//       { id: 13, subscale: 'hyperactivity', text: 'My friend gets distracted easily, has trouble concentrating' },
//       { id: 14, subscale: 'hyperactivity', text: 'My friend thinks before they act' },
//       { id: 15, subscale: 'hyperactivity', text: 'My friend finishes what they start and pays attention well' },
      
//       // Peer Problems (items 16-20)
//       { id: 16, subscale: 'peer', text: 'My friend tends to spend time alone rather than with others' },
//       { id: 17, subscale: 'peer', text: 'My friend has at least one close friend (other than me)' },
//       { id: 18, subscale: 'peer', text: 'Other people generally like my friend' },
//       { id: 19, subscale: 'peer', text: 'My friend gets picked on or bullied by others' },
//       { id: 20, subscale: 'peer', text: 'My friend gets along better with adults than people our age' },
      
//       // Prosocial (items 21-25)
//       { id: 21, subscale: 'prosocial', text: 'My friend is considerate of other people\'s feelings' },
//       { id: 22, subscale: 'prosocial', text: 'My friend shares things with others' },
//       { id: 23, subscale: 'prosocial', text: 'My friend helps when someone is hurt, upset or feeling ill' },
//       { id: 24, subscale: 'prosocial', text: 'My friend is kind to younger people' },
//       { id: 25, subscale: 'prosocial', text: 'My friend often offers to help others' }
//     ]
//   };

//   const handleResponseChange = (questionId, value) => {
//     setResponses(prev => ({
//       ...prev,
//       [`${currentVersion}_${questionId}`]: parseInt(value)
//     }));
//   };

//   const calculateScores = () => {
//     const currentQuestions = questions[currentVersion];
//     const scores = {
//       emotional: 0,
//       conduct: 0,
//       hyperactivity: 0,
//       peer: 0,
//       prosocial: 0
//     };

//     currentQuestions.forEach(q => {
//       const response = responses[`${currentVersion}_${q.id}`] || 0;
//       let score = response;
      
//       // Reverse scoring for positive items
//       const reverseItems = [7, 14, 15, 17, 18];
//       if (reverseItems.includes(q.id)) {
//         score = 2 - response;
//       }
      
//       scores[q.subscale] += score;
//     });

//     const totalDifficulties = scores.emotional + scores.conduct + scores.hyperactivity + scores.peer;
    
//     return { ...scores, totalDifficulties };
//   };

//   const getScoreInterpretation = (score, subscale) => {
//     const cutoffs = {
//       totalDifficulties: { normal: [0, 15], borderline: [16, 19], abnormal: [20, 40] },
//       emotional: { normal: [0, 5], borderline: [6, 6], abnormal: [7, 10] },
//       conduct: { normal: [0, 3], borderline: [4, 4], abnormal: [5, 10] },
//       hyperactivity: { normal: [0, 5], borderline: [6, 6], abnormal: [7, 10] },
//       peer: { normal: [0, 3], borderline: [4, 5], abnormal: [6, 10] },
//       prosocial: { normal: [6, 10], borderline: [5, 5], abnormal: [0, 4] }
//     };

//     const ranges = cutoffs[subscale];
//     if (score >= ranges.normal[0] && score <= ranges.normal[1]) return 'Normal';
//     if (score >= ranges.borderline[0] && score <= ranges.borderline[1]) return 'Borderline';
//     return 'Abnormal';
//   };

//   const getScoreColor = (interpretation) => {
//     switch (interpretation) {
//       case 'Normal': return 'text-green-600';
//       case 'Borderline': return 'text-yellow-600';
//       case 'Abnormal': return 'text-red-600';
//       default: return 'text-gray-600';
//     }
//   };

//   const isComplete = () => {
//     const currentQuestions = questions[currentVersion];
//     return currentQuestions.every(q => responses[`${currentVersion}_${q.id}`] !== undefined);
//   };

//   const resetQuestionnaire = () => {
//     setResponses({});
//     setShowResults(false);
//     setParticipantName('');
//   };

//   const versionLabels = {
//     parent: 'Parent/Guardian Version',
//     mentor: 'Mentor/Teacher Version',
//     friend: 'Friend/Peer Version'
//   };

//   if (showResults) {
//     const scores = calculateScores();
    
//     return (
//       <div className="max-w-4xl mx-auto p-6">
//         <div className="bg-white shadow-lg rounded-lg border border-gray-200">
//           <div className="px-6 py-4 border-b border-gray-200">
//             <h2 className="text-2xl font-bold text-gray-900">SDQ Results - {versionLabels[currentVersion]}</h2>
//             {participantName && <p className="text-gray-600 mt-1">Participant: {participantName}</p>}
//           </div>
//           <div className="p-6 space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="bg-gray-50 rounded-lg p-6">
//                 <h3 className="font-semibold text-lg mb-4 text-gray-900">Subscale Scores</h3>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-700">Emotional Symptoms:</span>
//                     <span className={`font-mono font-semibold ${getScoreColor(getScoreInterpretation(scores.emotional, 'emotional'))}`}>
//                       {scores.emotional}/10 ({getScoreInterpretation(scores.emotional, 'emotional')})
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-700">Conduct Problems:</span>
//                     <span className={`font-mono font-semibold ${getScoreColor(getScoreInterpretation(scores.conduct, 'conduct'))}`}>
//                       {scores.conduct}/10 ({getScoreInterpretation(scores.conduct, 'conduct')})
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-700">Hyperactivity/Inattention:</span>
//                     <span className={`font-mono font-semibold ${getScoreColor(getScoreInterpretation(scores.hyperactivity, 'hyperactivity'))}`}>
//                       {scores.hyperactivity}/10 ({getScoreInterpretation(scores.hyperactivity, 'hyperactivity')})
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-700">Peer Problems:</span>
//                     <span className={`font-mono font-semibold ${getScoreColor(getScoreInterpretation(scores.peer, 'peer'))}`}>
//                       {scores.peer}/10 ({getScoreInterpretation(scores.peer, 'peer')})
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-700">Prosocial Behavior:</span>
//                     <span className={`font-mono font-semibold ${getScoreColor(getScoreInterpretation(scores.prosocial, 'prosocial'))}`}>
//                       {scores.prosocial}/10 ({getScoreInterpretation(scores.prosocial, 'prosocial')})
//                     </span>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="bg-blue-50 rounded-lg p-6">
//                 <h3 className="font-semibold text-lg mb-4 text-gray-900">Total Scores</h3>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="font-semibold text-gray-700">Total Difficulties Score:</span>
//                     <span className="font-mono text-xl font-bold text-blue-700">{scores.totalDifficulties}/40</span>
//                   </div>
//                   <div className="text-sm text-gray-600">
//                     Interpretation: <span className={`font-semibold ${getScoreColor(getScoreInterpretation(scores.totalDifficulties, 'totalDifficulties'))}`}>
//                       {getScoreInterpretation(scores.totalDifficulties, 'totalDifficulties')}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
//               <h4 className="font-semibold text-gray-900 mb-2">Score Interpretation:</h4>
//               <div className="text-sm text-gray-700 space-y-1">
//                 <div>• <span className="font-semibold text-green-600">Normal:</span> Scores within the typical range for this age group</div>
//                 <div>• <span className="font-semibold text-yellow-600">Borderline:</span> Scores that may indicate emerging concerns</div>
//                 <div>• <span className="font-semibold text-red-600">Abnormal:</span> Scores that suggest significant difficulties requiring attention</div>
//               </div>
//               <p className="text-xs text-gray-600 mt-3 italic">
//                 Note: These results are for screening purposes only and should be interpreted by qualified professionals.
//               </p>
//             </div>
            
//             <div className="flex gap-4">
//               <button 
//                 onClick={() => setShowResults(false)}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//               >
//                 Back to Questionnaire
//               </button>
//               <button 
//                 onClick={resetQuestionnaire}
//                 className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
//               >
//                 Start New Assessment
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <div className="bg-white shadow-lg rounded-lg border border-gray-200">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h1 className="text-2xl font-bold text-gray-900">Strengths and Difficulties Questionnaire (SDQ)</h1>
//         </div>
//         <div className="p-6">
//           <div className="mb-6">
//             <label htmlFor="participant-name" className="block text-sm font-medium text-gray-700 mb-2">
//               Participant Name (Optional):
//             </label>
//             <input
//               id="participant-name"
//               type="text"
//               value={participantName}
//               onChange={(e) => setParticipantName(e.target.value)}
//               className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               placeholder="Enter participant's name"
//             />
//           </div>
          
//           {/* Version Tabs */}
//           <div className="mb-6">
//             <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
//               {Object.keys(versionLabels).map(version => (
//                 <button
//                   key={version}
//                   onClick={() => setCurrentVersion(version)}
//                   className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
//                     currentVersion === version 
//                       ? 'bg-white text-blue-700 shadow-sm' 
//                       : 'text-gray-500 hover:text-gray-700'
//                   }`}
//                 >
//                   {version === 'parent' ? 'Parent/Guardian' : 
//                    version === 'mentor' ? 'Mentor/Teacher' : 'Friend/Peer'}
//                 </button>
//               ))}
//             </div>
//           </div>
          
//           <div className="mb-6">
//             <h3 className="text-lg font-semibold mb-4 text-gray-900">{versionLabels[currentVersion]}</h3>
//             <p className="text-sm text-gray-600 mb-6">
//               Please rate each statement based on how you see this young adult's behavior over the past 6 months.
//             </p>
            
//             <div className="space-y-6">
//               {questions[currentVersion].map((question) => (
//                 <div key={question.id} className="border-b border-gray-200 pb-6">
//                   <div className="mb-4">
//                     <span className="inline-block text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded mb-2">
//                       Question {question.id}
//                     </span>
//                     <p className="text-base text-gray-900">{question.text}</p>
//                   </div>
                  
//                   <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-3 sm:space-y-0">
//                     {[
//                       { value: '0', label: 'Not True (0)' },
//                       { value: '1', label: 'Somewhat True (1)' },
//                       { value: '2', label: 'Certainly True (2)' }
//                     ].map(option => (
//                       <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
//                         <input
//                           type="radio"
//                           name={`${currentVersion}_${question.id}`}
//                           value={option.value}
//                           checked={responses[`${currentVersion}_${question.id}`] === parseInt(option.value)}
//                           onChange={(e) => handleResponseChange(question.id, e.target.value)}
//                           className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
//                         />
//                         <span className="text-sm text-gray-700">{option.label}</span>
//                       </label>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
            
//             <div className="mt-8">
//               <button 
//                 onClick={() => setShowResults(true)} 
//                 disabled={!isComplete()}
//                 className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
//                   isComplete() 
//                     ? 'bg-blue-600 text-white hover:bg-blue-700' 
//                     : 'bg-gray-300 text-gray-500 cursor-not-allowed'
//                 }`}
//               >
//                 {isComplete() ? 'Calculate Results' : `Please complete all ${questions[currentVersion].length} questions`}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SDQQuestionnaire;
import React, { useState } from 'react';

const SDQQuestionnaire = () => {
  const [currentVersion, setCurrentVersion] = useState('parent');
  const [responses, setResponses] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [participantName, setParticipantName] = useState('');

  // Questions for each subscale
  const questions = {
    parent: [
      // Emotional Symptoms (items 1-5)
      { id: 1, subscale: 'emotional', text: 'Your young adult often complains of headaches, stomach-aches or sickness' },
      { id: 2, subscale: 'emotional', text: 'Your young adult worries a lot' },
      { id: 3, subscale: 'emotional', text: 'Your young adult is often unhappy, depressed or tearful' },
      { id: 4, subscale: 'emotional', text: 'Your young adult is nervous in new situations and easily loses confidence' },
      { id: 5, subscale: 'emotional', text: 'Your young adult has many fears and is easily scared' },
      
      // Conduct Problems (items 6-10)
      { id: 6, subscale: 'conduct', text: 'Your young adult often loses their temper' },
      { id: 7, subscale: 'conduct', text: 'Your young adult generally does as they are told' },
      { id: 8, subscale: 'conduct', text: 'Your young adult often fights with others or bullies them' },
      { id: 9, subscale: 'conduct', text: 'Your young adult often lies or cheats' },
      { id: 10, subscale: 'conduct', text: 'Your young adult steals from home, work, or elsewhere' },
      
      // Hyperactivity/Inattention (items 11-15)
      { id: 11, subscale: 'hyperactivity', text: 'Your young adult is restless, overactive, cannot stay still for long' },
      { id: 12, subscale: 'hyperactivity', text: 'Your young adult is constantly fidgeting or squirming' },
      { id: 13, subscale: 'hyperactivity', text: 'Your young adult is easily distracted, concentration wanders' },
      { id: 14, subscale: 'hyperactivity', text: 'Your young adult thinks things out before acting' },
      { id: 15, subscale: 'hyperactivity', text: 'Your young adult sees tasks through to the end, good attention span' },
      
      // Peer Problems (items 16-20)
      { id: 16, subscale: 'peer', text: 'Your young adult tends to play alone' },
      { id: 17, subscale: 'peer', text: 'Your young adult has at least one good friend' },
      { id: 18, subscale: 'peer', text: 'Other people generally like your young adult' },
      { id: 19, subscale: 'peer', text: 'Your young adult is picked on or bullied by others' },
      { id: 20, subscale: 'peer', text: 'Your young adult gets along better with adults than with people their own age' },
      
      // Prosocial (items 21-25)
      { id: 21, subscale: 'prosocial', text: 'Your young adult is considerate of other people\'s feelings' },
      { id: 22, subscale: 'prosocial', text: 'Your young adult shares readily with others' },
      { id: 23, subscale: 'prosocial', text: 'Your young adult is helpful if someone is hurt, upset or feeling ill' },
      { id: 24, subscale: 'prosocial', text: 'Your young adult is kind to younger people' },
      { id: 25, subscale: 'prosocial', text: 'Your young adult often volunteers to help others' }
    ],
    
    mentor: [
      // Emotional Symptoms (items 1-5)
      { id: 1, subscale: 'emotional', text: 'This young adult often complains of headaches, stomach-aches or feeling unwell' },
      { id: 2, subscale: 'emotional', text: 'This young adult appears to worry a lot' },
      { id: 3, subscale: 'emotional', text: 'This young adult often seems unhappy, depressed or tearful' },
      { id: 4, subscale: 'emotional', text: 'This young adult is nervous in new situations and easily loses confidence' },
      { id: 5, subscale: 'emotional', text: 'This young adult has many fears and is easily scared' },
      
      // Conduct Problems (items 6-10)
      { id: 6, subscale: 'conduct', text: 'This young adult often loses their temper' },
      { id: 7, subscale: 'conduct', text: 'This young adult generally follows instructions and rules' },
      { id: 8, subscale: 'conduct', text: 'This young adult often has conflicts with others or shows aggressive behavior' },
      { id: 9, subscale: 'conduct', text: 'This young adult often lies or is dishonest' },
      { id: 10, subscale: 'conduct', text: 'This young adult takes things that are not theirs' },
      
      // Hyperactivity/Inattention (items 11-15)
      { id: 11, subscale: 'hyperactivity', text: 'This young adult is restless, overactive, cannot stay still for long' },
      { id: 12, subscale: 'hyperactivity', text: 'This young adult is constantly fidgeting or squirming' },
      { id: 13, subscale: 'hyperactivity', text: 'This young adult is easily distracted, concentration wanders' },
      { id: 14, subscale: 'hyperactivity', text: 'This young adult thinks things out before acting' },
      { id: 15, subscale: 'hyperactivity', text: 'This young adult sees tasks through to the end, has good attention span' },
      
      // Peer Problems (items 16-20)
      { id: 16, subscale: 'peer', text: 'This young adult tends to work or spend time alone' },
      { id: 17, subscale: 'peer', text: 'This young adult has at least one good friend' },
      { id: 18, subscale: 'peer', text: 'Other people generally like this young adult' },
      { id: 19, subscale: 'peer', text: 'This young adult is picked on or bullied by others' },
      { id: 20, subscale: 'peer', text: 'This young adult gets along better with adults than with peers' },
      
      // Prosocial (items 21-25)
      { id: 21, subscale: 'prosocial', text: 'This young adult is considerate of other people\'s feelings' },
      { id: 22, subscale: 'prosocial', text: 'This young adult shares readily with others' },
      { id: 23, subscale: 'prosocial', text: 'This young adult is helpful if someone is hurt, upset or feeling ill' },
      { id: 24, subscale: 'prosocial', text: 'This young adult is kind to younger people' },
      { id: 25, subscale: 'prosocial', text: 'This young adult often volunteers to help others' }
    ],
    
    friend: [
      // Emotional Symptoms (items 1-5)
      { id: 1, subscale: 'emotional', text: 'My friend often complains of headaches, stomach-aches or feeling unwell' },
      { id: 2, subscale: 'emotional', text: 'My friend seems to worry a lot' },
      { id: 3, subscale: 'emotional', text: 'My friend often seems unhappy, down or tearful' },
      { id: 4, subscale: 'emotional', text: 'My friend gets nervous in new situations and easily loses confidence' },
      { id: 5, subscale: 'emotional', text: 'My friend has many fears and is easily scared' },
      
      // Conduct Problems (items 6-10)
      { id: 6, subscale: 'conduct', text: 'My friend often loses their temper' },
      { id: 7, subscale: 'conduct', text: 'My friend generally follows rules and does what they should' },
      { id: 8, subscale: 'conduct', text: 'My friend often gets into fights or conflicts with others' },
      { id: 9, subscale: 'conduct', text: 'My friend sometimes lies or isn\'t truthful' },
      { id: 10, subscale: 'conduct', text: 'My friend takes things that don\'t belong to them' },
      
      // Hyperactivity/Inattention (items 11-15)
      { id: 11, subscale: 'hyperactivity', text: 'My friend is restless, very active, can\'t stay still for long' },
      { id: 12, subscale: 'hyperactivity', text: 'My friend is constantly fidgeting or moving around' },
      { id: 13, subscale: 'hyperactivity', text: 'My friend gets distracted easily, has trouble concentrating' },
      { id: 14, subscale: 'hyperactivity', text: 'My friend thinks before they act' },
      { id: 15, subscale: 'hyperactivity', text: 'My friend finishes what they start and pays attention well' },
      
      // Peer Problems (items 16-20)
      { id: 16, subscale: 'peer', text: 'My friend tends to spend time alone rather than with others' },
      { id: 17, subscale: 'peer', text: 'My friend has at least one close friend (other than me)' },
      { id: 18, subscale: 'peer', text: 'Other people generally like my friend' },
      { id: 19, subscale: 'peer', text: 'My friend gets picked on or bullied by others' },
      { id: 20, subscale: 'peer', text: 'My friend gets along better with adults than people our age' },
      
      // Prosocial (items 21-25)
      { id: 21, subscale: 'prosocial', text: 'My friend is considerate of other people\'s feelings' },
      { id: 22, subscale: 'prosocial', text: 'My friend shares things with others' },
      { id: 23, subscale: 'prosocial', text: 'My friend helps when someone is hurt, upset or feeling ill' },
      { id: 24, subscale: 'prosocial', text: 'My friend is kind to younger people' },
      { id: 25, subscale: 'prosocial', text: 'My friend often offers to help others' }
    ]
  };

  const handleResponseChange = (questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [`${currentVersion}_${questionId}`]: parseInt(value)
    }));
  };

  const calculateScores = () => {
    const currentQuestions = questions[currentVersion];
    const scores = {
      emotional: 0,
      conduct: 0,
      hyperactivity: 0,
      peer: 0,
      prosocial: 0
    };

    currentQuestions.forEach(q => {
      const response = responses[`${currentVersion}_${q.id}`] || 0;
      let score = response;
      
      // Reverse scoring for positive items
      const reverseItems = [7, 14, 15, 17, 18];
      if (reverseItems.includes(q.id)) {
        score = 2 - response;
      }
      
      scores[q.subscale] += score;
    });

    const totalDifficulties = scores.emotional + scores.conduct + scores.hyperactivity + scores.peer;
    
    return { ...scores, totalDifficulties };
  };

  const getScoreInterpretation = (score, subscale) => {
    const cutoffs = {
      totalDifficulties: { normal: [0, 15], borderline: [16, 19], abnormal: [20, 40] },
      emotional: { normal: [0, 5], borderline: [6, 6], abnormal: [7, 10] },
      conduct: { normal: [0, 3], borderline: [4, 4], abnormal: [5, 10] },
      hyperactivity: { normal: [0, 5], borderline: [6, 6], abnormal: [7, 10] },
      peer: { normal: [0, 3], borderline: [4, 5], abnormal: [6, 10] },
      prosocial: { normal: [6, 10], borderline: [5, 5], abnormal: [0, 4] }
    };

    const ranges = cutoffs[subscale];
    if (score >= ranges.normal[0] && score <= ranges.normal[1]) return 'Normal';
    if (score >= ranges.borderline[0] && score <= ranges.borderline[1]) return 'Borderline';
    return 'Abnormal';
  };

  const getScoreColor = (interpretation) => {
    switch (interpretation) {
      case 'Normal': return 'text-emerald-600';
      case 'Borderline': return 'text-amber-600';
      case 'Abnormal': return 'text-rose-600';
      default: return 'text-slate-600';
    }
  };

  const isComplete = () => {
    const currentQuestions = questions[currentVersion];
    return currentQuestions.every(q => responses[`${currentVersion}_${q.id}`] !== undefined);
  };

  const resetQuestionnaire = () => {
    setResponses({});
    setShowResults(false);
    setParticipantName('');
  };

  const versionLabels = {
    parent: 'Parent/Guardian Version',
    mentor: 'Mentor/Teacher Version',
    friend: 'Friend/Peer Version'
  };

  if (showResults) {
    const scores = calculateScores();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 overflow-hidden transform transition-all duration-500 hover:scale-[1.01]">
            <div className="px-8 py-6 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-b border-white/20">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                SDQ Results - {versionLabels[currentVersion]}
              </h2>
              {participantName && (
                <p className="text-white/80 mt-2 text-lg">Participant: <span className="font-semibold">{participantName}</span></p>
              )}
            </div>
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <h3 className="font-bold text-2xl mb-6 text-white flex items-center">
                    <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-3 animate-pulse"></div>
                    Subscale Scores
                  </h3>
                  <div className="space-y-4">
                    {[
                      ['Emotional Symptoms', scores.emotional, 'emotional'],
                      ['Conduct Problems', scores.conduct, 'conduct'],
                      ['Hyperactivity/Inattention', scores.hyperactivity, 'hyperactivity'],
                      ['Peer Problems', scores.peer, 'peer'],
                      ['Prosocial Behavior', scores.prosocial, 'prosocial']
                    ].map(([label, score, subscale], index) => (
                      <div key={subscale} className="group p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20" style={{animationDelay: `${index * 100}ms`}}>
                        <div className="flex justify-between items-center">
                          <span className="text-white font-medium">{label}:</span>
                          <span className={`font-mono font-bold text-lg ${getScoreColor(getScoreInterpretation(score, subscale))}`}>
                            {score}/10 ({getScoreInterpretation(score, subscale)})
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2 mt-2 overflow-hidden">
                          <div 
                            className="h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                            style={{width: `${(score / 10) * 100}%`}}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-indigo-800/40 to-purple-800/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                  <h3 className="font-bold text-2xl mb-6 text-white flex items-center">
                    <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3 animate-pulse"></div>
                    Total Score
                  </h3>
                  <div className="text-center">
                    <div className="relative inline-flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 p-1">
                        <div className="w-full h-full rounded-full bg-slate-900/80 flex items-center justify-center">
                          <span className="font-mono text-3xl font-bold text-white">{scores.totalDifficulties}</span>
                        </div>
                      </div>
                      <div className="absolute -bottom-2 text-white/60 text-sm font-medium">out of 40</div>
                    </div>
                    <div className="mt-6">
                      <div className="text-white/80 mb-2">Total Difficulties Score</div>
                      <div className={`text-xl font-bold ${getScoreColor(getScoreInterpretation(scores.totalDifficulties, 'totalDifficulties'))}`}>
                        {getScoreInterpretation(scores.totalDifficulties, 'totalDifficulties')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-2xl p-6 backdrop-blur-sm">
                <h4 className="font-bold text-white mb-4 text-lg flex items-center">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mr-2"></div>
                  Score Interpretation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                    <div>
                      <div className="font-semibold text-emerald-400">Normal</div>
                      <div className="text-white/70 text-xs">Typical range for age group</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <div>
                      <div className="font-semibold text-amber-400">Borderline</div>
                      <div className="text-white/70 text-xs">May indicate emerging concerns</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
                    <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
                    <div>
                      <div className="font-semibold text-rose-400">Abnormal</div>
                      <div className="text-white/70 text-xs">Significant difficulties requiring attention</div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">
                  Note: These results are for screening purposes only and should be interpreted by qualified professionals.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setShowResults(false)}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                  Back to Questionnaire
                </button>
                <button 
                  onClick={resetQuestionnaire}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-slate-600 to-slate-700 text-white rounded-2xl hover:from-slate-700 hover:to-slate-800 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                  Start New Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 overflow-hidden">
          <div className="px-8 py-6 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-b border-white/20">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Strengths and Difficulties Questionnaire
            </h1>
            <div className="flex items-center mt-2 text-white/60">
              <div className="w-1 h-1 bg-purple-400 rounded-full mr-2"></div>
              <span className="text-sm">SDQ Assessment Tool</span>
            </div>
          </div>
          
          <div className="p-8">
            <div className="mb-8">
              <label htmlFor="participant-name" className="block text-sm font-semibold text-white mb-3">
                Participant Name (Optional)
              </label>
              <input
                id="participant-name"
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                className="w-full p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-purple-400 text-white placeholder-white/50 transition-all duration-300"
                placeholder="Enter participant's name"
              />
            </div>
            
            {/* Version Tabs */}
            <div className="mb-8">
              <div className="flex space-x-2 bg-white/10 p-2 rounded-2xl backdrop-blur-sm border border-white/20">
                {Object.keys(versionLabels).map((version, index) => (
                  <button
                    key={version}
                    onClick={() => setCurrentVersion(version)}
                    className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      currentVersion === version 
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg transform scale-105' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                    style={{animationDelay: `${index * 100}ms`}}
                  >
                    {version === 'parent' ? 'Parent/Guardian' : 
                     version === 'mentor' ? 'Mentor/Teacher' : 'Friend/Peer'}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full mr-4"></div>
                <h3 className="text-2xl font-bold text-white">{versionLabels[currentVersion]}</h3>
              </div>
              
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-6 mb-8 border border-white/10">
                <p className="text-white/80 leading-relaxed">
                  Please rate each statement based on how you see this young adult's behavior over the past 6 months.
                </p>
              </div>
              
              <div className="space-y-6">
                {questions[currentVersion].map((question, index) => (
                  <div 
                    key={question.id} 
                    className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                    style={{animationDelay: `${index * 50}ms`}}
                  >
                    <div className="mb-6">
                      <div className="flex items-center mb-4">
                        <span className="inline-flex items-center justify-center w-8 h-8 text-xs font-bold text-indigo-900 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mr-3">
                          {question.id}
                        </span>
                        <span className="text-xs font-semibold text-white/60 bg-white/10 px-3 py-1 rounded-full">
                          {question.subscale.charAt(0).toUpperCase() + question.subscale.slice(1)}
                        </span>
                      </div>
                      <p className="text-white text-lg leading-relaxed ml-11">{question.text}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 ml-11">
                      {[
                        { value: '0', label: 'Not True', color: 'from-emerald-400 to-green-500' },
                        { value: '1', label: 'Somewhat True', color: 'from-amber-400 to-orange-500' },
                        { value: '2', label: 'Certainly True', color: 'from-rose-400 to-red-500' }
                      ].map((option, optionIndex) => (
                        <label 
                          key={option.value} 
                          className="group/option flex items-center p-4 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-all duration-300 border border-white/10 hover:border-white/20"
                        >
                          <div className="relative">
                            <input
                              type="radio"
                              name={`${currentVersion}_${question.id}`}
                              value={option.value}
                              checked={responses[`${currentVersion}_${question.id}`] === parseInt(option.value)}
                              onChange={(e) => handleResponseChange(question.id, e.target.value)}
                              className="sr-only"
                            />
                            <div className={`w-5 h-5 rounded-full border-2 transition-all duration-300 ${
                              responses[`${currentVersion}_${question.id}`] === parseInt(option.value) 
                                ? `border-transparent bg-gradient-to-r ${option.color} shadow-lg` 
                                : 'border-white/30 group-hover/option:border-white/50'
                            }`}>
                              {responses[`${currentVersion}_${question.id}`] === parseInt(option.value) && (
                                <div className="w-full h-full flex items-center justify-center">
                                  <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="ml-3 flex-1">
                            <div className="text-white font-medium">{option.label}</div>
                            <div className="text-white/50 text-sm">({option.value})</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                <button 
                  onClick={() => setShowResults(true)} 
                  disabled={!isComplete()}
                  className={`w-full py-5 px-6 rounded-2xl font-bold text-lg transition-all duration-300 transform ${
                    isComplete() 
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-xl hover:shadow-2xl hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900' 
                      : 'bg-gradient-to-r from-slate-600 to-slate-700 text-white/50 cursor-not-allowed opacity-50'
                  }`}
                >
                  {isComplete() ? 'Calculate Results' : `Please complete all ${questions[currentVersion].length} questions`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SDQQuestionnaire;