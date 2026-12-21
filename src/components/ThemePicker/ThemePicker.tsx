type ThemePickerProps = {
  theme: string
  /** All choosable names, as returned by useTheme. */
  themes: string[]
  onChange: (theme: string) => void
  label?: string
}

/** A labelled select for choosing the theme. State stays in the app's useTheme. */
export function ThemePicker({ theme, themes, onChange, label = 'Theme' }: ThemePickerProps) {
  return (
    <label className="koi-theme-picker">
      <span>{label}</span>
      <select value={theme} onChange={(event) => onChange(event.target.value)}>
        {themes.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </label>
  )
}
