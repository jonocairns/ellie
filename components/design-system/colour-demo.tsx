"use client";

import { ExamplePanel } from "@/components/design-system/example-panel";
import { type Mode, useLocalMode } from "@/components/theme/local-mode";

type Role = { name: string } & Record<Mode, string>;

function Swatches({ roles }: { roles: Role[] }) {
  const mode = useLocalMode()?.mode;
  return (
    <ul className="grid grid-cols-2 gap-4 desktop:grid-cols-3">
      {roles.map((role) => (
        <li className="flex items-center gap-3" key={role.name}>
          <span
            aria-hidden="true"
            className="h-10 w-10 shrink-0 rounded-small border border-border"
            style={{ background: `var(--color-${role.name})` }}
          />
          <span className="grid min-w-0">
            <span className="type-small break-words font-semibold">{role.name}</span>
            <span className="type-x-small text-muted-foreground">
              {mode ? role[mode] : " "}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Every role colour, with its value in the panel's mode. */
export function ColourDemo({ roles }: { roles: Role[] }) {
  return (
    <ExamplePanel className="p-6 tablet:p-8" label="Role colours">
      <Swatches roles={roles} />
    </ExamplePanel>
  );
}
