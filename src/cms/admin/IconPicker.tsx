"use client";

import { FieldDescription, FieldLabel, useField } from "@payloadcms/ui";
import { Icon, ICON_NAMES } from "@/components/Icon";
import type { IconName } from "@/lib/types";

type Props = {
  path: string;
  field: { name: string; label?: unknown; admin?: { description?: unknown }; required?: boolean };
  readOnly?: boolean;
};

/**
 * Icon field shown as a grid of the website's icons: click one to choose it. Saves the icon's name,
 * so it works on text and select icon fields alike.
 */
export function IconPicker({ path, field, readOnly }: Props) {
  const { value, setValue } = useField<string>({ path });
  const label = typeof field.label === "string" ? field.label : "Icon";
  const description = typeof field.admin?.description === "string" ? field.admin.description : "Click an icon to use it. Click it again to clear it.";

  return (
    <div className="field-type ask-icon-picker">
      <FieldLabel label={label} path={path} required={field.required} />
      <div className="ask-icons" role="radiogroup" aria-label={label}>
        {ICON_NAMES.map((name) => {
          const on = value === name;
          return (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={on}
              title={name}
              disabled={readOnly}
              className={`ask-icon${on ? " on" : ""}`}
              onClick={() => setValue(on && !field.required ? "" : name)}
            >
              <Icon name={name as IconName} size={22} />
              <span>{name}</span>
            </button>
          );
        })}
      </div>
      <FieldDescription description={description} path={path} />
    </div>
  );
}
