import QuestionTimer from "./QuestionTimer"
import Answers from "./Answers";

export default function Question({ questionText, answers, onSelectAnswer, selectedAnswer, answerState, onSkipAnswer, activeQuestionsIndex
}) {
    return <div id="question">
        <QuestionTimer key={activeQuestionsIndex} timeout={10000} onTimeout={onSkipAnswer} />
        <h2>
            {questionText}
        </h2>
        <Answers key={activeQuestionsIndex} answers={answers} answerState={answerState}
            selectedAnswer={selectedAnswer} onSelect={onSelectAnswer} />
    </div>
}