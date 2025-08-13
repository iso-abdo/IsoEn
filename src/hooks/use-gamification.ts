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

      // Add points for correct answers
      pointsToAdd += correctAnswersCount * POINTS.CORRECT_QUIZ_ANSWER;

      // Add points for completion
      pointsToAdd += isExam ? POINTS.EXAM_COMPLETION : POINTS.QUIZ_COMPLETION;

      const newQuizzesCompleted = [...prev.quizzesCompleted, quizId];
      const newExamsCompleted = isExam ? [...prev.examsCompleted, quizId] : prev.examsCompleted;

      const newData: UserData = {
        ...prev,
        totalPoints: prev.totalPoints + pointsToAdd,
        quizzesCompleted: newQuizzesCompleted,
        examsCompleted: newExamsCompleted,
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