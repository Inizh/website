import type { Product } from "@/types";

interface SpecTableProps {
  specs: Product["specs"];
}

export function SpecTable({ specs }: SpecTableProps) {
  return (
    <div className="space-y-8">
      {specs.map((group) => (
        <div key={group.group}>
          <h3 className="type-title-sm mb-3 text-ink">{group.group}</h3>
          <dl className="divide-y divide-hairline overflow-hidden rounded-lg border border-hairline bg-surface">
            {group.items.map((item) => (
              <div key={item.label} className="grid grid-cols-2 gap-4 px-4 py-3">
                <dt className="type-body-sm text-body">{item.label}</dt>
                <dd className="type-body-sm text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
