import { FC, ReactNode } from "react";

export type AppScreen = "find" | "recipe" | "shopping" | "cook" | "plate";

const INK = "#1c1000";
const YELLOW = "#f5b52e";
const PICTURE = "#e3e1df";

interface TextProps {
  x: number;
  y: number;
  children: ReactNode;
  centred?: boolean;
}

const Title: FC<TextProps> = ({ x, y, children }) => (
  <text x={x} y={y} fontSize={33} fontWeight={800} style={{ fontStretch: "125%" }}>
    {children}
  </text>
);

const Label: FC<TextProps> = ({ x, y, children, centred }) => (
  <text
    x={x}
    y={y}
    fontSize={17}
    fontWeight={600}
    textAnchor={centred ? "middle" : undefined}
  >
    {children}
  </text>
);

const Pill: FC<{ x: number; y: number; width: number; label: string }> = ({
  x,
  y,
  width,
  label,
}) => (
  <>
    <rect x={x} y={y} width={width} height={52} rx={26} fill={YELLOW} />
    <Label x={x + width / 2} y={y + 32} centred>
      {label}
    </Label>
  </>
);

const Picture: FC<{ x: number; y: number; width: number; height: number }> = (
  props,
) => <rect {...props} rx={16} fill={PICTURE} />;

const ingredients = [
  "Chicken thighs",
  "Scotch bonnet",
  "Thyme",
  "Allspice",
  "Rice",
  "Kidney beans",
];

const screens: Record<AppScreen, { label: string; content: ReactNode }> = {
  find: {
    label: "searching for a recipe",
    content: (
      <>
        <Title x={24} y={94}>
          What are you
        </Title>
        <Title x={24} y={130}>
          cooking?
        </Title>
        <rect
          x={24.5}
          y={160.5}
          width={271}
          height={47}
          rx={23.5}
          fill="none"
          stroke={INK}
          strokeOpacity={0.25}
        />
        <text x={41} y={190} fontSize={16}>
          Search recipes
        </text>
        <Picture x={24} y={232} width={272} height={142} />
        <Label x={24} y={401}>
          Jerk chicken
        </Label>
        <Picture x={24} y={426} width={272} height={142} />
        <Label x={24} y={595}>
          Curry goat
        </Label>
      </>
    ),
  },
  recipe: {
    label: "a recipe",
    content: (
      <>
        <Picture x={0} y={-16} width={320} height={372} />
        <Title x={24} y={417}>
          Jerk chicken
        </Title>
        <Label x={24} y={454}>
          Serves 4, 50 minutes
        </Label>
        <text x={24} y={489} fontSize={17}>
          Smoky and spicy off the grill.
        </text>
        <text x={24} y={513} fontSize={17}>
          Finished with a squeeze of lime.
        </text>
        <Pill x={24} y={616} width={272} label="Start cooking" />
      </>
    ),
  },
  shopping: {
    label: "a shopping list",
    content: (
      <>
        <Title x={24} y={94}>
          Shopping list
        </Title>
        {ingredients.map((name, index) => {
          const y = 144 + index * 64;
          const ticked = index < 2;
          return (
            <g key={name}>
              <rect
                x={ticked ? 24 : 24.75}
                y={ticked ? y : y + 0.75}
                width={ticked ? 24 : 22.5}
                height={ticked ? 24 : 22.5}
                rx={7}
                fill={ticked ? YELLOW : "none"}
                stroke={ticked ? "none" : INK}
                strokeOpacity={0.25}
                strokeWidth={1.5}
              />
              {ticked && (
                <path
                  d={`M30 ${y + 12}l4 4 8-8`}
                  fill="none"
                  stroke={INK}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <Label x={60} y={y + 18}>
                {name}
              </Label>
              <rect x={24} y={y + 39} width={272} height={1} fill={PICTURE} />
            </g>
          );
        })}
        <Pill x={24} y={616} width={272} label="Add to basket" />
      </>
    ),
  },
  cook: {
    label: "a cooking step",
    content: (
      <>
        <Label x={24} y={82}>
          Step 3 of 6
        </Label>
        <Picture x={24} y={110} width={272} height={268} />
        <Title x={24} y={433}>
          Grill until the
        </Title>
        <Title x={24} y={470}>
          skin is dark
        </Title>
        <Title x={24} y={507}>
          and crisp.
        </Title>
        <Pill x={24} y={537} width={130} label="Back" />
        <Pill x={166} y={537} width={130} label="Next" />
      </>
    ),
  },
  plate: {
    label: "a finished meal, ready to save",
    content: (
      <>
        <rect width={320} height={692} fill={PICTURE} />
        <Title x={24} y={556}>
          Enjoy your
        </Title>
        <Title x={24} y={592}>
          meal
        </Title>
        <Pill x={24} y={616} width={272} label="Save recipe" />
      </>
    ),
  },
};

interface PhoneMockupProps {
  screen: AppScreen;
  /** Every screen it can show, in order, to slide across between them. */
  screens?: AppScreen[];
  className?: string;
}

/**
 * PLACEHOLDER: the dummy Original Flava app from the Figma file, until real
 * screenshots arrive. Drawn as an SVG so it is sharp at every size. The
 * phone itself stays still while its screens slide.
 */
const PhoneMockup: FC<PhoneMockupProps> = ({
  screen,
  screens: row = [screen],
  className = "",
}) => (
  <svg
    viewBox="0 0 344 716"
    role="img"
    aria-label={`Phone showing ${screens[screen].label} in the Original Flava app`}
    fill={INK}
    className={`h-auto ${className}`}
  >
    <rect width={344} height={716} rx={60} fill="#000" />
    <svg x={12} y={12} width={320} height={692}>
      <clipPath id={`phone-screen-${row.join("-")}`}>
        <rect width={320} height={692} rx={48} />
      </clipPath>
      <g clipPath={`url(#phone-screen-${row.join("-")})`}>
        <rect width={320} height={692} fill="#fff" />
        {row.map((name, index) => (
          <g
            key={name}
            style={{
              transform: `translateX(${(index - row.indexOf(screen)) * 320}px)`,
            }}
            className="transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.1,1)] motion-reduce:transition-none"
          >
            {screens[name].content}
          </g>
        ))}
      </g>
    </svg>
    <rect x={124} y={24} width={96} height={28} rx={14} fill="#000" />
    <rect
      x={0.5}
      y={0.5}
      width={343}
      height={715}
      rx={59.5}
      fill="none"
      stroke="#eef1f8"
      strokeOpacity={0.3}
    />
  </svg>
);

export default PhoneMockup;
