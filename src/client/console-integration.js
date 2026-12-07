/**
 * Integration layer wiring all 6 Tiana Console views, shared UI primitives,
 * styles, and bilingual dictionaries into the DSH Tiana client panel.
 */
import { consoleEn, consoleZh } from './locale/console-locale.js';
import { CONSOLE_CSS } from './shared/console-styles.js';
import { createConsoleUI } from './shared/console-ui.js';
import { createFunctionsView } from './views/functions.js';
import { createDatabasesView } from './views/databases.js';
import { createFilesView } from './views/files.js';
import { createThirdPartyView } from './views/third-party.js';
import { createSecretsView } from './views/secrets.js';
import { createRepositoriesView } from './views/repositories.js';

export { consoleEn, consoleZh, CONSOLE_CSS };

export const CONSOLE_SECTIONS = new Set([
  'functions',
  'third-party',
  'databases',
  'files',
  'secrets',
  'repositories',
]);

export function createConsoleModules(React) {
  const ui = createConsoleUI(React);
  const FunctionsView = createFunctionsView(React, ui);
  const DatabasesView = createDatabasesView(React, ui);
  const FilesView = createFilesView(React, ui);
  const ThirdPartyView = createThirdPartyView(React, ui);
  const SecretsView = createSecretsView(React, ui);
  const RepositoriesView = createRepositoriesView(React, ui);

  function ConsoleViewRouter(props) {
    const { section } = props;
    if (section === 'functions') return React.createElement(FunctionsView, props);
    if (section === 'databases') return React.createElement(DatabasesView, props);
    if (section === 'files') return React.createElement(FilesView, props);
    if (section === 'third-party') return React.createElement(ThirdPartyView, props);
    if (section === 'secrets') return React.createElement(SecretsView, props);
    if (section === 'repositories') return React.createElement(RepositoriesView, props);
    return null;
  }

  return {
    ui,
    ConsoleIcon: ui.ConsoleIcon,
    ConfirmDialog: ui.ConfirmDialog,
    ConsoleViewRouter,
  };
}
