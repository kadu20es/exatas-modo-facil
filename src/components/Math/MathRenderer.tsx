import katex from "katex";
import { Fragment, type ReactNode } from "react";

export function MathRenderer({
  expression,
  display = false,
  className = "",
}: {
  expression: string;
  display?: boolean;
  className?: string;
}) {
  const rendered = katex.renderToString(expression, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
  });
  return (
    <span
      className={`${display ? "block overflow-x-auto" : "inline-block"} [&_.katex]:text-[length:inherit] ${className}`}
      dangerouslySetInnerHTML={{ __html: rendered }}
    />
  );
}

function renderLine(
  line: string,
  lineIndex: number,
  formatFractions: boolean,
): ReactNode {
  const parts = line.split(
    /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|\$(?:\\.|[^$])+\$)/g,
  );

  return parts.map((part, index) => {
    if (!part) return null;
    if (part.startsWith("\\[") && part.endsWith("\\]")) {
      return (
        <MathRenderer
          key={`${lineIndex}-${index}`}
          expression={part.slice(2, -2)}
          display
        />
      );
    }
    if (part.startsWith("\\(") && part.endsWith("\\)")) {
      return (
        <MathRenderer
          key={`${lineIndex}-${index}`}
          expression={part.slice(2, -2)}
        />
      );
    }
    if (part.startsWith("$$") && part.endsWith("$$")) {
      return (
        <MathRenderer
          key={`${lineIndex}-${index}`}
          expression={part.slice(2, -2)}
          display
        />
      );
    }
    if (part.startsWith("$") && part.endsWith("$")) {
      return (
        <MathRenderer
          key={`${lineIndex}-${index}`}
          expression={part.slice(1, -1)}
        />
      );
    }

    if (formatFractions) {
      const fractionPattern = /(-?\d+)\s*\/\s*(\d+|x)\b/gi;
      const rendered: ReactNode[] = [];
      let cursor = 0;
      let match: RegExpExecArray | null;

      while ((match = fractionPattern.exec(part)) !== null) {
        if (match.index > cursor)
          rendered.push(part.slice(cursor, match.index));
        rendered.push(
          <MathRenderer
            key={`${lineIndex}-${index}-${match.index}`}
            expression={`\\frac{${match[1]}}{${match[2]}}`}
          />,
        );
        cursor = match.index + match[0].length;
      }

      if (cursor > 0) {
        if (cursor < part.length) rendered.push(part.slice(cursor));
        return <span key={`${lineIndex}-${index}`}>{rendered}</span>;
      }
    }

    return <Fragment key={`${lineIndex}-${index}`}>{part}</Fragment>;
  });
}

export function MathText({
  children,
  formatFractions = false,
}: {
  children: string;
  formatFractions?: boolean;
}): ReactNode {
  const lines = children.split(/\r?\n/);

  return (
    <>
      {lines.map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && <br />}
          {renderLine(line, lineIndex, formatFractions)}
        </Fragment>
      ))}
    </>
  );
}
