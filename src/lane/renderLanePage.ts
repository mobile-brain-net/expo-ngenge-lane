import { laneSitWords, laneTally } from "./laneSit";
import { laneTheme } from "./theme/laneTheme";
import type { LaneStop } from "./types";

function escapeLanePage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderLanePage(stops: readonly LaneStop[]): string {
  const ordered = [...stops].sort((left, right) => left.place - right.place);
  const downCount = ordered.filter((stop) => stop.down).length;
  const rows =
    ordered.length === 0
      ? '<p class="empty">No stops on the lane.</p>'
      : `<ul>${ordered
          .map((stop) => {
            const state = stop.down ? "Still down" : "Lifted";
            return `<li><span>Stop ${stop.place}</span><em>${escapeLanePage(laneSitWords(stop.place))}</em><em>${state}</em></li>`;
          })
          .join("")}</ul>`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${laneTheme.field}; color: ${laneTheme.ink}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { font-size: 16px; line-height: 1.4; margin: 0 0 8px; }
  ul { list-style: none; padding: 0; margin: 12px 0 0; }
  li { padding: 12px 0; border-top: 1px solid ${laneTheme.ink}; font-size: 18px; font-weight: 600; }
  em { font-style: normal; display: block; margin-top: 2px; font-size: 14px; font-weight: 500; }
  .empty { font-size: 16px; }
</style>
</head>
<body>
  <h1>The lane</h1>
  <p class="lead">${escapeLanePage(laneTally(downCount))}</p>
  ${rows}
</body>
</html>`;
}
