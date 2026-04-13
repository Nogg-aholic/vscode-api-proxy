const vscode = typeof acquireVsCodeApi === 'function' ? acquireVsCodeApi() : { postMessage() {} };
const app = document.getElementById('app');

const fallbackState = {
  version: 'preview',
  running: false,
  host: '127.0.0.1',
  requestedPort: 43111,
  activePort: undefined,
  transportMode: 'both',
  autoStart: true,
  endpoints: [],
  connections: [],
};

let state = { ...fallbackState };
let refs;

const send = (action, extra = {}) => {
  vscode.postMessage({ action, ...extra });
};

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (typeof text === 'string') {
    node.textContent = text;
  }
  return node;
};

const icon = (name) => {
  const node = el('span', `codicon codicon-${name}`);
  node.setAttribute('aria-hidden', 'true');
  return node;
};

const button = (className, label, onClick, title) => {
  const node = el('button', className, label);
  node.type = 'button';
  if (title) {
    node.title = title;
    node.setAttribute('aria-label', title);
  }
  node.addEventListener('click', onClick);
  return node;
};

const iconButton = (glyph, onClick, title) => {
  const node = button('icon-button', '', onClick, title);
  node.appendChild(icon(glyph));
  return node;
};

const createRow = (label, value, options = {}) => {
  const row = el('div', `row${options.single ? ' single' : ''}`);
  row.append(el('span', 'meta-label', label));
  row.append(el('span', options.className || '', value));
  return row;
};

const createEndpointRow = (endpoint) => {
  const row = el('div', 'endpoint-row');
  const main = el('div', 'endpoint-main');
  main.append(el('div', 'meta-label', endpoint.label), el('div', 'endpoint-value mono', endpoint.value));
  const actions = el('div', 'endpoint-actions');
  actions.appendChild(button('link-button', 'Copy', () => send('copyEndpoint', { value: endpoint.value, label: endpoint.label })));
  row.append(main, actions);
  return row;
};

const createConnectionCard = (connection) => {
  const card = el('article', 'connection-card');

  const header = el('div', 'connection-header');
  const address = el('div', 'mono', connection.remoteAddress);
  const chip = el('div', 'transport-badge', connection.transport.toUpperCase());
  header.append(address, chip);

  const meta = el('div', 'connection-meta');
  meta.append(
    createRow('Path', connection.path, { single: true, className: 'connection-path mono' }),
    createRow('Last seen', formatTimestamp(connection.lastSeenAt)),
    createRow('Opened', formatTimestamp(connection.connectedAt)),
    createRow('Requests', String(connection.requestCount)),
  );

  card.append(header, meta);
  return card;
};

const formatTimestamp = (value) => {
  if (!value) return '--';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
};

const renderEndpoints = () => {
  refs.endpointList.replaceChildren();
  if (!state.endpoints.length) {
    refs.endpointEmpty.hidden = false;
    refs.endpointList.appendChild(refs.endpointEmpty);
    return;
  }
  refs.endpointEmpty.hidden = true;
  state.endpoints.forEach((endpoint) => refs.endpointList.appendChild(createEndpointRow(endpoint)));
};

const renderConnections = () => {
  refs.connectionList.replaceChildren();
  if (!state.connections.length) {
    refs.connectionEmpty.hidden = false;
    refs.connectionList.appendChild(refs.connectionEmpty);
    return;
  }
  refs.connectionEmpty.hidden = true;
  state.connections.forEach((connection) => refs.connectionList.appendChild(createConnectionCard(connection)));
};

const renderSummary = () => {
  refs.footerVersion.textContent = state.version;
  refs.footerPort.textContent = `Port ${state.activePort ?? state.requestedPort}`;
  refs.footerHost.textContent = state.host;
  refs.statusBadge.textContent = state.running ? 'Online' : 'Stopped';
  refs.statusBadge.className = `status-badge ${state.running ? 'online' : 'offline'}`;
  refs.transportSelect.value = state.transportMode;
  refs.portInput.value = String(state.requestedPort ?? 43111);
  refs.autoStartCheckbox.checked = Boolean(state.autoStart);
  refs.startButton.disabled = state.running;
  refs.stopButton.disabled = !state.running;
};

const renderShell = () => {
  app.textContent = '';
  const shell = el('div', 'shell');

  const topbar = el('header', 'topbar');
  const brand = el('div', 'brand');
  brand.append(icon('plug'), el('span', '', 'VS Code API Proxy'));
  const topbarActions = el('div', 'topbar-actions');
  topbarActions.append(iconButton('refresh', () => send('refresh'), 'Refresh'));
  topbar.append(brand, topbarActions);

  const toolbar = el('section', 'toolbar');
  const toolbarMain = el('div', 'toolbar-main');
  const startButton = button('action-button primary', 'Start Server', () => send('startServer'));
  const toolbarSecondary = el('div', 'toolbar-secondary');
  const stopButton = button('action-button secondary danger', 'Stop', () => send('stopServer'));
  const restartButton = button('action-button secondary', 'Restart', () => send('restartServer'));
  toolbarMain.appendChild(startButton);
  toolbarSecondary.append(stopButton, restartButton);
  toolbar.append(toolbarMain, toolbarSecondary);

  const content = el('section', 'content');
  const configPanel = el('section', 'panel');
  configPanel.append(el('div', 'panel-title', 'Configuration'));
  const fieldGrid = el('div', 'field-grid');

  const transportField = el('div', 'field');
  transportField.append(el('label', '', 'Transport'));
  const transportSelect = el('select', 'select');
  [
    { value: 'fetch', label: 'Fetch' },
    { value: 'ws', label: 'WebSocket' },
    { value: 'both', label: 'Both' },
  ].forEach((option) => {
    const node = document.createElement('option');
    node.value = option.value;
    node.textContent = option.label;
    transportSelect.appendChild(node);
  });
  transportField.appendChild(transportSelect);

  const portField = el('div', 'field');
  portField.append(el('label', '', 'Preferred Port'));
  const portInput = el('input', 'input');
  portInput.type = 'number';
  portInput.min = '1';
  portInput.step = '1';
  portField.appendChild(portInput);

  const autoStartRow = el('label', 'checkbox-row');
  autoStartRow.append(el('span', 'checkbox-label', 'Auto start on activation'));
  const autoStartCheckbox = document.createElement('input');
  autoStartCheckbox.type = 'checkbox';
  autoStartRow.appendChild(autoStartCheckbox);

  const saveButton = button('action-button secondary', 'Apply', () => {
    send('saveConfig', {
      transportMode: transportSelect.value,
      port: Number(portInput.value || state.requestedPort || 43111),
      autoStart: autoStartCheckbox.checked,
    });
  });

  fieldGrid.append(transportField, portField, autoStartRow, saveButton);
  configPanel.appendChild(fieldGrid);

  const endpointBar = el('div', 'sectionbar');
  endpointBar.append(el('span', '', 'Endpoints'), el('span', '', 'Copyable'));
  const endpointPanel = el('section', 'panel');
  const endpointList = el('div', 'endpoint-list');
  const endpointEmpty = el('div', 'empty', 'Endpoints appear once the server is running.');
  endpointList.appendChild(endpointEmpty);
  endpointPanel.appendChild(endpointList);

  const connectionsSection = el('div', 'sectionbar');
  connectionsSection.append(el('span', '', 'Active Connections'), el('span', '', 'Live'));
  const connectionPanel = el('section', 'panel');
  const connectionList = el('div', 'connection-list');
  const connectionEmpty = el('div', 'empty', 'No active clients connected.');
  connectionList.appendChild(connectionEmpty);
  connectionPanel.appendChild(connectionList);

  content.append(configPanel, endpointBar, endpointPanel, connectionsSection, connectionPanel);

  const footer = el('footer', 'footer');
  const footerLeft = el('div', 'footer-left');
  const footerVersion = el('div', 'footer-chip', state.version);
  const footerHost = el('div', 'footer-chip', state.host);
  footerLeft.append(footerVersion, footerHost);
  const footerRight = el('div', 'footer-right');
  const footerPort = el('div', 'footer-chip', 'Port --');
  const statusBadge = el('div', 'status-badge offline', 'Stopped');
  footerRight.append(footerPort, statusBadge);
  footer.append(footerLeft, footerRight);

  shell.append(topbar, toolbar, content, footer);
  app.appendChild(shell);

  refs = {
    transportSelect,
    portInput,
    autoStartCheckbox,
    endpointList,
    endpointEmpty,
    connectionList,
    connectionEmpty,
    footerVersion,
    footerHost,
    footerPort,
    statusBadge,
    startButton,
    stopButton,
  };

  renderEndpoints();
  renderConnections();
  renderSummary();
};

const applyState = (nextState) => {
  state = {
    ...fallbackState,
    ...nextState,
    endpoints: [...(nextState.endpoints || [])],
    connections: [...(nextState.connections || [])],
  };
  renderEndpoints();
  renderConnections();
  renderSummary();
};

const applyConnections = (connections) => {
  state.connections = [...connections];
  renderConnections();
  renderSummary();
};

window.addEventListener('message', (event) => {
  const message = event.data;
  switch (message?.type) {
    case 'state':
      applyState(message.state || fallbackState);
      break;
    case 'connections':
      applyConnections(message.connections || []);
      break;
  }
});

renderShell();
