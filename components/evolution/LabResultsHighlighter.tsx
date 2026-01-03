interface LabResultsHighlighterProps {
  date: string;
  results: string;
}

export function LabResultsHighlighter({ date, results }: LabResultsHighlighterProps) {
  const checkCriticality = (param: string, value: number, hasLeftShift: boolean = false): "critical" | "warning" | "normal" => {
    switch (param) {
      case "HB":
        if (value < 7.0) return "critical";
        if (value >= 7.0 && value <= 8.9) return "warning";
        return "normal";

      case "K":
        if (value >= 6.0) return "critical";
        if (value < 3.0) return "critical";
        if (value >= 5.1 && value <= 5.9) return "warning";
        return "normal";

      case "CR":
        if (value >= 2.0) return "critical";
        if (value >= 1.3 && value <= 1.9) return "warning";
        return "normal";

      case "PLQ":
        if (value < 50) return "critical";
        if (value >= 50 && value <= 100) return "warning";
        return "normal";

      case "LEUCO":
        if (value > 13000 && hasLeftShift) return "critical";
        if (value > 15000) return "warning";
        return "normal";

      case "GLI":
        if (value > 250) return "critical";
        if (value < 50) return "critical";
        if (value > 180) return "warning";
        if (value < 70) return "warning";
        return "normal";

      case "NA":
        if (value < 125 || value > 155) return "critical";
        if (value < 130 || value > 150) return "warning";
        return "normal";

      default:
        return "normal";
    }
  };

  const getColorClass = (criticality: "critical" | "warning" | "normal"): string => {
    switch (criticality) {
      case "critical":
        return "text-destructive font-bold";
      case "warning":
        return "text-yellow-600 dark:text-yellow-500 font-semibold";
      default:
        return "text-foreground";
    }
  };

  const parseAndHighlight = (resultsString: string) => {
    const hasLeftShift = /\d+%B/.test(resultsString);
    const pattern = /(HB|HT|LEUCO|PLQ|CR|UR|K|NA|MG|GLI)\s+([\d,]+)(\s+MIL)?/gi;

    const parts: JSX.Element[] = [];
    let lastIndex = 0;
    let match;

    while ((match = pattern.exec(resultsString)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={`text-${lastIndex}`} className="text-foreground">
            {resultsString.substring(lastIndex, match.index)}
          </span>
        );
      }

      const param = match[1].toUpperCase();
      const valueStr = match[2].replace(",", ".");
      const value = parseFloat(valueStr);

      const criticality = checkCriticality(param, value, hasLeftShift && param === "LEUCO");
      const colorClass = getColorClass(criticality);

      parts.push(
        <span key={`param-${match.index}`} className={colorClass}>
          {match[0]}
        </span>
      );

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < resultsString.length) {
      parts.push(
        <span key={`text-end`} className="text-foreground">
          {resultsString.substring(lastIndex)}
        </span>
      );
    }

    return parts;
  };

  return (
    <div className="text-sm">
      <p className="font-medium">
        <span className="text-primary">LAB ({date}):</span>{" "}
        {parseAndHighlight(results)}
      </p>
    </div>
  );
}
