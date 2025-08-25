import { useCallback, useState } from "react";
import QUESTIONS from '../questions'
import quizCompleteImg from '../assets/quiz-complete.png';
import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";
import Question from "./Question";

export default function Quiz() {

    const [answerState, setAnswerState] = useState('');
    const [userAnswers, setUseAnswers] = useState([]);
    // move on the next question after the user has answered or skipped
    // the current question
    // if the user has not answered the current question, we will
    // use the last question as the active question
    const activeQuestionsIndex = answerState === '' ? userAnswers.length : userAnswers.length - 1;
    const quizIsComplete = activeQuestionsIndex === QUESTIONS.length;

    if (quizIsComplete) {
        return <div id="summary">
            <img src={quizCompleteImg} alt="Trophy Icon" />
            <h2>Quiz Completed!</h2>
        </div>
    }

    const handleSelectAnswer = useCallback(function handleSelectAnswer(selctedAnswer) {
        setAnswerState('answered')
        setUseAnswers((prevAnswers) => [...prevAnswers, selctedAnswer]);

        setTimeout(() => {
            if (selctedAnswer === QUESTIONS[activeQuestionsIndex].answers[0]) {
                setAnswerState('correct');
            }
            else {
                setAnswerState('wrong');
            }

            setTimeout(() => {
                setAnswerState('');
            }, 2000);

        }, 1000);
    }, [activeQuestionsIndex]);

    const handleSkipAnswer = useCallback(() => handleSelectAnswer
        (null), [handleSelectAnswer]);

    return (
        <div id="quiz">
            <Question
                key={activeQuestionsIndex}
                questionText={QUESTIONS[activeQuestionsIndex].text}
                answers={QUESTIONS[activeQuestionsIndex].answers}
                onSelectAnswer={handleSelectAnswer}
                selectedAnswer={userAnswers[userAnswers.length - 1]}
                answerState={answerState}
                onSkipAnswer={handleSkipAnswer} />
        </div>
    )
}