import { t as tr } from "../../i18n";
import type { FrontendState, FrontendToBackend } from "../../types";
import { checkbox, makeButton, memoriaSprite, section, textNode } from "../components";

export function renderAboutTab(
  host: HTMLElement,
  state: FrontendState | null,
  send: (msg: FrontendToBackend) => void,
): void {
  host.replaceChildren();

  const hero = section(tr("ui.tabs.aboutTab.hero.memoria"));
  const card = document.createElement("div");
  card.className = "lmb-about-hero";
  card.appendChild(memoriaSprite(64));
  const right = document.createElement("div");
  const title = document.createElement("div");
  title.className = "lmb-hero-title";
  title.textContent = tr("ui.tabs.aboutTab.renderAboutTab.memoriaTheLumiBooksLibrarian");
  const tag = document.createElement("div");
  tag.className = "lmb-about-line";
  tag.textContent =
    tr("ui.tabs.aboutTab.renderAboutTab.nyandereCatgirlInAMaidUniformBlack");
  right.append(title, tag);
  card.append(right);
  hero.body.appendChild(card);
  host.appendChild(hero.wrap);

  if (state) {
    renderDiagnostics(host, state, send);
  }

  const ack = section(tr("ui.tabs.aboutTab.ack.acknowledgements"));
  const a = document.createElement("div");
  a.className = "lmb-about-line";
  a.textContent =
    tr("ui.tabs.aboutTab.renderAboutTab.builtOnLumiverseSpindleWithPromptsAnd");
  ack.body.appendChild(a);
  host.appendChild(ack.wrap);
}

function renderDiagnostics(host: HTMLElement, state: FrontendState, send: (msg: FrontendToBackend) => void): void {
  const sec = section(tr("ui.tabs.aboutTab.sec.privateDiagnostics"));
  sec.body.appendChild(checkbox({
    checked: state.settings.localLogsDisabled,
    label: tr("ui.tabs.aboutTab.renderDiagnostics.turnOffLocalLogsThisIsNot"),
    onChange: (localLogsDisabled) => send({ type: "save_settings", chatId: state.activeChatId, patch: { localLogsDisabled } }),
  }));
  sec.body.appendChild(textNode(tr("ui.tabs.aboutTab.renderDiagnostics.tracksUiFailuresNavigationRequestsFilingCoverage"), "lmb-help"));
  const actions = document.createElement("div"); actions.className = "lmb-actions";
  const chatId = state.activeChatId;
  actions.append(makeButton(tr("ui.tabs.aboutTab.renderDiagnostics.exportDiagnostics"), () => send({ type: "diagnostics_export", chatId })),
    makeButton(tr("ui.tabs.aboutTab.renderDiagnostics.clearDiagnostics"), () => send({ type: "diagnostics_clear", chatId })));
  sec.body.appendChild(actions); host.appendChild(sec.wrap);
}
