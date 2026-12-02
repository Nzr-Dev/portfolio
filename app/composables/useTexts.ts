import homeText from "@/content/home.json";
import commonText from "@/content/common.json";

export function useTexts() {
  return {
    ...homeText,
    common: commonText,
  };
}
