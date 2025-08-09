# **App Name**: EngExplorer

## Core Features:

- Lesson Display: Present English lessons with Arabic translations in a clear, structured format. Support both Arabic and English text side-by-side for better comprehension. Lessons will be stored in a Firebase Firestore collection named "lessons" with fields: - title_en - title_ar - content_en - content_ar - examples (array of objects with { en, ar, type })
- Examples Presentation: Show example sentences and words for each lesson from the "examples" field.
- MCQ Generation: Admin can create and edit multiple-choice questions (MCQ) for each unit. Store in Firestore collection "quizzes" with fields: - unit - questions (array with question_en, question_ar, options, correctIndex) Generate tests of 10–20 questions per unit.
- MCQ Display: Display MCQ tests to the user in a mobile-friendly layout. Allow answer selection and test submission.
- Feedback Mechanism: Offer immediate feedback after each question or after submitting the full test, showing correct/incorrect answers and the correct choice.
- Security: Implement Firestore Security Rules so only admins can create/update/delete lessons and quizzes. Regular users can only read lessons/quizzes and create their own attempts.

## Style Guidelines:

- Use a clean, organized layout with clear separation between content sections. Prioritize readability with adequate spacing and responsive design for mobile.
- Use 'Inter' (sans-serif) for English text and 'Tajawal' or 'Cairo' for Arabic text to ensure clarity and modern appearance.
- Use simple, intuitive icons (Material Icons) to represent different app sections, keeping the style consistent.
- Use subtle animations for page transitions and feedback messages to enhance user experience without distracting from the content.