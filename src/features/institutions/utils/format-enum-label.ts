const customEnumLabels: Record<string, string> = {
  NON_AUTONOMOUS: "Non-Autonomous (Affiliated)",
};

export function formatEnumLabel(value: string) {
  return (
    customEnumLabels[value] ??
    value
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}
