"use client";

interface Props {
  value: string;
  onChange: (lang: string) => void;
  label: string;
}

const LANGUAGES = [
  { code: "KR", label: "한국어" },
  { code: "JP", label: "日本語" },
];

export default function LanguageSelector({
  value,
  onChange,
  label,
}: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-400 font-medium">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-white transition"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
}