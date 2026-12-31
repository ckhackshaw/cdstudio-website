import { ChangeEvent, FC, ReactNode } from "react";
import { LONG_LIMIT, Question, SHORT_LIMIT } from "@/lib/projectForm";
import SlideOpen from "./SlideOpen";

interface FieldProps {
  name: Question;
  label: string;
  value: string;
  error?: string;
  optional?: boolean;
  onChange: (name: Question, value: string) => void;
}

const boxStyles = (error?: string) =>
  `type-body block w-full rounded-xl bg-foreground/8 px-4 text-foreground outline-offset-2 transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
    error
      ? "border-2 border-error"
      : "border border-foreground/40 hover:border-foreground/70"
  }`;

const errorId = (name: Question) => `${name}-error`;

export const FieldError: FC<{ name: Question; children?: string }> = ({
  name,
  children,
}) => (
  <SlideOpen>
    {children && (
      <p id={errorId(name)} className="type-label pt-2 text-error">
        {children}
      </p>
    )}
  </SlideOpen>
);

const Field: FC<FieldProps & { children: ReactNode }> = ({
  name,
  label,
  optional,
  error,
  children,
}) => (
  <div>
    <label htmlFor={name} className="type-label mb-2 block">
      {label}
      {optional && " (optional)"}
    </label>
    {children}
    <FieldError name={name}>{error}</FieldError>
  </div>
);

/** What every kind of field shares, including how errors are announced. */
const control = ({ name, value, error, optional, onChange }: FieldProps) => ({
  id: name,
  name,
  value,
  "aria-required": !optional,
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? errorId(name) : undefined,
  onChange: (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => onChange(name, event.target.value),
});

export const TextField: FC<
  FieldProps & { type?: "text" | "email"; autoComplete?: string }
> = ({ type = "text", autoComplete, ...props }) => (
  <Field {...props}>
    <input
      {...control(props)}
      type={type}
      autoComplete={autoComplete}
      maxLength={SHORT_LIMIT}
      className={`${boxStyles(props.error)} h-14`}
    />
  </Field>
);

export const LongField: FC<FieldProps> = (props) => (
  <Field {...props}>
    <textarea
      {...control(props)}
      maxLength={LONG_LIMIT}
      className={`${boxStyles(props.error)} h-40 resize-y py-3.5`}
    />
  </Field>
);

export const SelectField: FC<FieldProps & { choices: string[] }> = ({
  choices,
  ...props
}) => (
  <Field {...props}>
    <div className="relative">
      <select
        {...control(props)}
        className={`${boxStyles(props.error)} h-14 cursor-pointer appearance-none pr-12 *:bg-background *:text-foreground`}
      >
        <option value="" disabled>
          Choose one
        </option>
        {choices.map((choice) => (
          <option key={choice}>{choice}</option>
        ))}
      </select>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
      >
        <path d="M4 7L10 13L16 7" />
      </svg>
    </div>
  </Field>
);

interface ChoiceFieldProps {
  name: Question;
  label: string;
  choices: { id: string; name: string }[];
  chosen: string[];
  error?: string;
  onChange: (chosen: string[]) => void;
}

/** Pills that can be switched on and off, as many as the visitor likes. */
export const ChoiceField: FC<ChoiceFieldProps> = ({
  name,
  label,
  choices,
  chosen,
  error,
  onChange,
}) => (
  <fieldset aria-describedby={error ? errorId(name) : undefined}>
    <legend className="type-label mb-4">{label}</legend>
    <div className="flex flex-wrap gap-3">
      {choices.map((choice) => {
        const selected = chosen.includes(choice.id);
        return (
          <label
            key={choice.id}
            className={`type-label relative isolate flex cursor-pointer items-center overflow-hidden rounded-full border bg-foreground/8 px-6 py-3.5 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-foreground ${
              selected
                ? "border-accent text-background"
                : `hover:border-foreground/70 ${
                    error ? "border-error" : "border-foreground/40"
                  }`
            }`}
          >
            <input
              type="checkbox"
              name={name}
              value={choice.id}
              checked={selected}
              aria-invalid={Boolean(error)}
              onChange={() =>
                onChange(
                  selected
                    ? chosen.filter((id) => id !== choice.id)
                    : [...chosen, choice.id],
                )
              }
              className="sr-only"
            />
            {/* The colour fills in from the left, then the tick is drawn. */}
            <span
              aria-hidden
              className={`absolute -inset-px -z-10 origin-left bg-accent transition-transform duration-400 ease-out motion-reduce:transition-none ${
                selected ? "" : "scale-x-0"
              }`}
            />
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className={`h-4 transition-[width,margin] duration-300 ease-out motion-reduce:transition-none ${
                selected ? "mr-2 w-4" : "w-0"
              }`}
            >
              <path
                d="M3 8.5L6.5 12L13 4.5"
                pathLength={1}
                strokeDasharray="1 2"
                className={`motion-reduce:transition-none ${
                  selected
                    ? "transition-[stroke-dashoffset] delay-200 duration-300 [stroke-dashoffset:0]"
                    : "opacity-0 [stroke-dashoffset:1]"
                }`}
              />
            </svg>
            {choice.name}
          </label>
        );
      })}
    </div>
    <FieldError name={name}>{error}</FieldError>
  </fieldset>
);
