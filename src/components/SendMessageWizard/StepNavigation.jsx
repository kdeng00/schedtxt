import React from 'react';
import styles from './SendMessageWizard.module.css';

function StepNavigation({
  currentStep,
  onNext,
  onBack,
  onSubmit,
  onDone,
  canProceed,
  canGoBack,
  isSubmitting,
  submissionError,
}) {
  const renderButtons = () => {
    switch (currentStep) {
      case 'select':
      case 'message':
        return (
          <>
            <button
              onClick={onBack}
              disabled={!canGoBack}
              className={`${styles.navButton} ${styles.backButton}`}
            >
              Back
            </button>
            <button
              onClick={onNext}
              disabled={!canProceed}
              className={`${styles.navButton} ${styles.nextButton}`}
            >
              {currentStep === 'select' ? 'Next' : 'Review'}
            </button>
          </>
        );
      case 'schedule':
        return (
          <>
            <button
              onClick={onBack}
              disabled={!canGoBack}
              className={`${styles.navButton} ${styles.backButton}`}
            >
              Back
            </button>
            <button
              onClick={onNext}
              disabled={!canProceed}
              className={`${styles.navButton} ${styles.nextButton}`}
            >
              {currentStep === 'schedule' ? 'Next' : 'Review'}
            </button>
          </>
        );
      case 'confirm':
        return (
          <>
            <button
              onClick={onBack}
              className={`${styles.navButton} ${styles.backButton}`}
            >
              Back
            </button>
            <button
              onClick={onSubmit}
              disabled={isSubmitting}
              className={`${styles.navButton} ${styles.submitButton}`}
            >
              {isSubmitting ? 'Sending...' : 'Send Messages'}
            </button>
          </>
        );
      case 'result':
        return (
          <button
            onClick={onDone}
            className={`${styles.navButton} ${styles.doneButton}`}
          >
            Done
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className={styles.navigation}>
      {renderButtons()}
      {submissionError && (
        <span className={styles.error} style={{ color: '#dc2626' }}>
          {submissionError}
        </span>
      )}
    </div>
  );
}

export default StepNavigation;
