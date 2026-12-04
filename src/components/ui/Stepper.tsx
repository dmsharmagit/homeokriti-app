/**
 * Homeokriti UI — Multi-Step Progress Stepper Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 */
"use client";

import { CheckCircleIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import styles from "./Stepper.module.scss";

export interface StepperStep {
  id: string;
  title: string;
  description?: string;
}

export type StepperOrientation = "horizontal" | "vertical";

export interface StepperProps {
  /** Ordered sequence of workflow or treatment stages. */
  steps: readonly StepperStep[];
  /** Zero-based index of the currently active step. */
  currentStep: number;
  /** Layout orientation (horizontal defaults to vertical stack on narrow mobile). */
  orientation?: StepperOrientation;
  /** Optional handler allowing click selection of steps. */
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Stepper({
  steps,
  currentStep,
  orientation = "horizontal",
  onStepClick,
  className,
}: StepperProps) {
  return (
    <ol
      aria-label="Progress steps"
      className={cn(
        styles.list,
        orientation === "horizontal" ? styles.horizontal : styles.vertical,
        className,
      )}
    >
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isLast = index === steps.length - 1;

        const nodeClass = cn(
          styles.node,
          isCompleted && styles.nodeCompleted,
          isActive && styles.nodeActive,
          onStepClick && styles.nodeButton,
        );

        const nodeContent = isCompleted ? (
          <CheckCircleIcon size={18} />
        ) : (
          <span>{index + 1}</span>
        );

        return (
          <li
            key={step.id}
            aria-current={isActive ? "step" : undefined}
            className={styles.step}
          >
            <div className={styles.headerTrack}>
              {onStepClick ? (
                <button
                  type="button"
                  onClick={() => onStepClick(index)}
                  aria-label={`Step ${index + 1}: ${step.title}`}
                  className={nodeClass}
                >
                  {nodeContent}
                </button>
              ) : (
                <span className={nodeClass}>{nodeContent}</span>
              )}

              {!isLast ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    styles.connector,
                    isCompleted && styles.connectorDone,
                  )}
                />
              ) : null}
            </div>

            <div className={styles.textGroup}>
              <div className={styles.titleRow}>
                <p
                  className={cn(
                    styles.stepTitle,
                    isActive && styles.titleActive,
                    isCompleted && styles.titleCompleted,
                  )}
                >
                  {step.title}
                </p>
              </div>
              {step.description ? (
                <p className={styles.stepDesc}>{step.description}</p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default Stepper;
