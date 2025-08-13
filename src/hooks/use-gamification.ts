'use client';

import { useState, useEffect, useCallback } from 'react';
import type { UserData, QuestionBank } from '@/types';

const GAMIFICATION_KEY = 'gamification-data';

const initialData: UserData = {
  totalPoints: 0,
  lessonsCompleted: [],
  quizzesCompleted: [],
  examsCompleted: [],
  questionBankCorrectAnswers: {
    mcq: [],
    true_false: [],
    fill_blank: [],
  },
};

const POINTS = {
  LESSON_COMPLETION: 10,
  CORRECT_QUIZ_ANSWER: 2,
  CORRECT_QB_ANSWER: 2,
  QUIZ_COMPLETION: 20,
  EXAM_COMPLETION: 40,
};

export function useGamification() {
  const [userData, setUserData] = useState<UserData>(initialData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(GAMIFICATION_KEY);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // Basic validation to ensure the loaded data has the expected structure
        if (parsedData.questionBankCorrectAnswers) {
            setUserData(parsedData);
        } else {
            // If data is malformed, reset to initial
            localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(initialData));
        }
      } else {
        localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(initialData));
      }
    } catch (error) {
      console.error("Failed to load gamification data from localStorage", error);
      // In case of error (e.g. parsing failed), reset to initial state
      localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(initialData));
    }
    setReady(true);
  }, []);

  const saveData = useCallback((data: UserData) => {
    try {
      const json = JSON.stringify(data);
      localStorage.setItem(GAMIFICATION_KEY, json);
      setUserData(data);
    } catch (error) {
        console.error("Failed to save gamification data to localStorage", error);
    }
  }, []);


  const addPoints = useCallback((points: number) => {
    setUserData(prev => {
        const newData = { ...prev, totalPoints: prev.totalPoints + points };
        saveData(newData);
        return newData;
    });
  }, [saveData]);


  const completeQuiz = useCallback((quizId: string, correctAnswersCount: number) => {
    setUserData(prev => {
      if (prev.quizzesCompleted.includes(quizId)) {
        return prev;
      }
      
      let pointsToAdd = 0;
      const isExam = quizId.startsWith('final-exam');
      const isLessonQuiz = quizId.startsWith('unit-');

      // Add points for correct answers
      pointsToAdd += correctAnswersCount * POINTS.CORRECT_QUIZ_ANSWER;

      // Add points for quiz/exam completion
      pointsToAdd += isExam ? POINTS.EXAM_COMPLETION : POINTS.QUIZ_COMPLETION;

      const newQuizzesCompleted = [...prev.quizzesCompleted, quizId];
      const newExamsCompleted = isExam ? [...prev.examsCompleted, quizId] : prev.examsCompleted;
      let newLessonsCompleted = prev.lessonsCompleted;

      // Add points for lesson completion if it's a lesson quiz and not completed before
      if (isLessonQuiz && !prev.lessonsCompleted.includes(quizId)) {
          pointsToAdd += POINTS.LESSON_COMPLETION;
          newLessonsCompleted = [...prev.lessonsCompleted, quizId];
      }


      const newData: UserData = {
        ...prev,
        totalPoints: prev.totalPoints + pointsToAdd,
        quizzesCompleted: newQuizzesCompleted,
        examsCompleted: newExamsCompleted,
        lessonsCompleted: newLessonsCompleted,
      };
      
      saveData(newData);
      return newData;
    });
  }, [saveData]);


  const addPointsForCorrectAnswer = useCallback((type: keyof QuestionBank, questionIndex: number) => {
      setUserData(prev => {
        const alreadyAnswered = prev.questionBankCorrectAnswers[type]?.includes(questionIndex);
        if (alreadyAnswered) {
            return prev;
        }

        const newCorrectAnswers = {
            ...prev.questionBankCorrectAnswers,
            [type]: [...(prev.questionBankCorrectAnswers[type] || []), questionIndex]
        };

        const newData: UserData = {
            ...prev,
            totalPoints: prev.totalPoints + POINTS.CORRECT_QB_ANSWER,
            questionBankCorrectAnswers: newCorrectAnswers
        };
        
        saveData(newData);
        return newData;
      });

  }, [saveData]);


  return { userData, ready, addPoints, completeQuiz, addPointsForCorrectAnswer };
}
