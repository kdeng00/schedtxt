import React from 'react';

import ViewContact from './ViewContact';
import ModifyForm from './ModifyForm';
import ConfirmationStep from './ConfirmationStep';
import StepNavigation from './StepNavigation';
import useViewContactWizard from './useViewContactWizard';

import styles from './ViewContactWizard.module.css';

function ViewContactWizardModal({ isOpen, onClose, onComplete }) {
  const wizard = useViewContactWizard();

  if (!isOpen) return null;

  const renderStep = () => {
    switch (wizard.currentStep) {
      case 'select':
        return (
          <ViewContact
            selectedContact={wizard.selectedContact}
            onSelectedContact={wizard.onSelectedContact}
          />
        );
      case 'modify':
        return (
          <ModifyForm
            contactDetails={wizard.contactDetails}
            setContactDetails={wizard.setContactDetails}
          />
        );
      case 'confirm':
        return (
          <ConfirmationStep
            selectedContact={wizard.selectedContact}
            contactDetails={wizard.contactDetails}
            isSubmitting={wizard.isSubmitting}
          />
        );
      case 'result':
        return (
          <div className={styles.resultStep}>
            <div className={styles.successIcon}>✓</div>
            <h3 className={styles.resultTitle}>
              Contact Updated Successfully!
            </h3>
            <p className={styles.resultMessage}>
              The contact details have been updated and saved to your address
              book. You can now close this window.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  const handleClose = () => {
    wizard.reset();
    onClose();
  };

  const handleComplete = () => {
    wizard.reset();
    onComplete();
  };

  const stepTitles = {
    select: 'Select Contact',
    modify: 'Edit Contact Details',
    confirm: 'Review Changes',
    result: 'Update Complete',
  };

  const steps = ['select', 'modify', 'confirm', 'result'];
  const currentStepIndex = steps.indexOf(wizard.currentStep);

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {stepTitles[wizard.currentStep]}
          </h2>
          <button
            onClick={handleClose}
            className={styles.closeButton}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className={styles.stepIndicator}>
          {steps.map((step, index) => (
            <div
              key={step}
              className={`${styles.stepDot} ${
                index < currentStepIndex ? styles.completed : ''
              } ${index === currentStepIndex ? styles.active : ''}`}
            />
          ))}
        </div>

        <div className={styles.modalBody}>{renderStep()}</div>

        <div className={styles.modalFooter}>
          <StepNavigation
            currentStep={wizard.currentStep}
            onNext={wizard.nextStep}
            onBack={wizard.prevStep}
            onSubmit={wizard.submit}
            onDone={handleComplete}
            canProceed={wizard.canProceedToNextStep}
            canGoBack={wizard.canGoBack}
            isSubmitting={wizard.isSubmitting}
            submissionError={wizard.submissionError}
          />
        </div>
      </div>
    </div>
  );
}

export default ViewContactWizardModal;
