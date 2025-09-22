import styles from './app.module.css';
import data from './data.json';
import {useState} from "react";

export const App = () => {

// Можно задать 2 состояния — steps и activeIndex
    const [steps, setSteps] = useState(data);
    const [activeIndex, setActiveIndex] = useState(0);

    // И определить 3 обработчика: Клик назад, Клик вперед, Начать сначала

    const clickButtonBack = () => {
        if (!isFirstStep) {
            setActiveIndex(activeIndex - 1);
        }
    }

    const clickButtonNext = () => {
        if (!isLastStep) {
            setActiveIndex(activeIndex + 1);
        } else {
            setActiveIndex(0);
        }


    }

    const clickButtonReturn = (index) => {
        setActiveIndex(index);
    }

    const currentStep = steps[activeIndex];

    // И 2 переменных-флага — находимся ли мы на первом шаге, и находимся ли на последнем
    const isFirstStep = activeIndex === 0;
    const isLastStep = activeIndex === steps.length - 1;


    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1>Инструкция по готовке пельменей</h1>
                <div className={styles.steps}>
                    <div className={styles['steps-content']}>
                        <h2>{currentStep.title}</h2>
                        <p>{currentStep.content}</p>
                    </div>
                    <ul className={styles['steps-list']}>
                        {steps.map((step, index) => {
                            const isActive = index === activeIndex;
                            const isDone = index < activeIndex;

                            return (
                                <li
                                    key={step.id}
                                    className={`${styles['steps-item']} ${
                                        isActive ? styles.active : ''
                                    } ${isDone ? styles.done : ''}`}
                                >
                                    <button
                                        className={styles['steps-item-button']}
                                        onClick={() => clickButtonReturn(index)}
                                    >
                                        {index + 1}
                                    </button>
                                    Шаг {index + 1}
                                </li>
                            );
                        })}

                    </ul>
                    <div className={styles['buttons-container']}>
                        <button
                            className={styles.button}
                            onClick={clickButtonBack}
                            disabled={isFirstStep}>
                            Назад
                        </button>
                        <button
                            className={styles.button}
                            onClick={clickButtonNext}
                        >
                            {isLastStep ? 'Начать сначала' : 'Далее'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};