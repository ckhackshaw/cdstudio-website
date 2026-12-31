import { FC } from "react";
import {
  Answers,
  budgets,
  Errors,
  Question,
  serviceChoices,
  sources,
  startTimes,
} from "@/lib/projectForm";
import Arrive from "./Arrive";
import { ChoiceField, LongField, SelectField, TextField } from "./fields";

interface StepFieldsProps {
  step: number;
  answers: Answers;
  errors: Errors;
  onAnswer: (question: Question, value: string | string[]) => void;
}

const StepFields: FC<StepFieldsProps> = ({
  step,
  answers,
  errors,
  onAnswer,
}) => {
  const field = (name: Exclude<Question, "services">) => ({
    name,
    value: answers[name],
    error: errors[name],
    onChange: onAnswer,
  });

  switch (step) {
    case 0:
      return (
        <div className="grid gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-8">
          <Arrive>
            <TextField {...field("name")} label="Name" autoComplete="name" />
          </Arrive>
          <Arrive>
            <TextField
              {...field("email")}
              label="Email"
              type="email"
              autoComplete="email"
            />
          </Arrive>
          <Arrive>
            <TextField
              {...field("company")}
              label="Company name"
              autoComplete="organization"
            />
          </Arrive>
          <Arrive>
            <TextField
              {...field("website")}
              label="Website"
              optional
              autoComplete="url"
            />
          </Arrive>
        </div>
      );
    case 1:
      return (
        <div className="grid gap-6 md:gap-8">
          <Arrive>
            <ChoiceField
              name="services"
              label="Which services do you need?"
              choices={serviceChoices}
              chosen={answers.services}
              error={errors.services}
              onChange={(chosen) => onAnswer("services", chosen)}
            />
          </Arrive>
          <Arrive>
            <LongField {...field("goals")} label="What do you want to achieve?" />
          </Arrive>
        </div>
      );
    case 2:
      return (
        <div className="grid gap-6 md:gap-8">
          <Arrive>
            <SelectField {...field("budget")} label="Budget" choices={budgets} />
          </Arrive>
          <Arrive>
            <SelectField
              {...field("start")}
              label="When do you want to start?"
              choices={startTimes}
            />
          </Arrive>
          <Arrive>
            <TextField {...field("deadline")} label="Any deadline?" optional />
          </Arrive>
        </div>
      );
    default:
      return (
        <div className="grid gap-6 md:gap-8">
          <Arrive>
            <LongField {...field("details")} label="Tell us about it" />
          </Arrive>
          <Arrive>
            <TextField
              {...field("references")}
              label="Sites you like"
              optional
            />
          </Arrive>
          <Arrive>
            <SelectField
              {...field("source")}
              label="How did you hear about us?"
              choices={sources}
            />
          </Arrive>
          <Arrive>
            <p className="type-label opacity-60">
              We only use your details to reply to you.
            </p>
          </Arrive>
        </div>
      );
  }
};

export default StepFields;
