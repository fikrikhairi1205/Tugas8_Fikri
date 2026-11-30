interface Opsi {
  nilai: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  nilai: string;
  opsi: Opsi[];
  onChange: (nilai: string) => void;
}

// Komponen reusable: dropdown berlabel.
export function SelectField({ label, nilai, opsi, onChange }: SelectFieldProps) {
  return (
    <label className="select">
      <span>{label}</span>
      <select value={nilai} onChange={(e) => onChange(e.target.value)}>
        {opsi.map((o) => (
          <option key={o.nilai} value={o.nilai}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
