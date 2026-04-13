# VS Code API Proxy

VS Code extension that exposes configurable RPC transports into the VS Code extension host.

## Goal

Preserve this external call shape:

```ts
const commands = await this.callServerAsync(vscode.commands.getCommands, true);
```

The external runtime uses `vscode` types only for compile-time reference. The host resolves the passed method reference into a stable API path and executes it inside the extension host.

## Constraints

- No temp build artifacts
- No temp source mirroring
- No cached preview server output
- No bundling user code into temp folders

## Transport Modes

The extension can expose:

- `fetch`
- `ws`
- `both`

Configure this through `vscodeApiProxy.transport`.

`vscodeApiProxy.port` controls the listening port.

`vscodeApiProxy.autoStart` controls whether the proxy starts automatically on activation.

## Sidebar

The extension now contributes an activity-bar sidebar with:

- start, stop, and restart controls
- transport mode selection
- preferred port editing
- auto-start toggle
- active connection visibility for fetch and websocket clients

Fetch requests are shown as short-lived recent activity entries, while websocket sessions remain visible until disconnect.

## Fetch Wire Format

The browser or external runtime sends:

```json
{
  "path": ["commands", "getCommands"],
  "args": [true]
}
```

The extension executes:

```ts
await vscode.commands.getCommands(true)
```

## Typed usage

See `src/shared/callHost.ts` for the type-safe helper.

## Scope

This package is now proxy-only:

- fetch RPC transport
- websocket RPC transport
- VS Code host method invocation
- host surface description
- OpenAPI generation for host functions and explored namespace catalogs

OpenAPI generation is split into:

- single-function docs
- namespace catalog docs
- fetch convenience rendering for Scalar

RPC special operations are available on both fetch RPC and ws RPC:

- `__openapi`
- `__openapiScalar`
- `__openapiCatalog`
- `__openapiCatalogScalar`

Fetch convenience routes (`/openapi` and `/openapi/scalar`) now treat the target as an exploration root. They accept `symbol`, `path`, or `namespace` query parameters. For example, requesting `vscode.commands` generates a catalog document whose pseudo paths are shaped like `/vscode/commands/getCommands`, while actual invocation routing remains unchanged.

Catalog targets are namespace-browseable subsets. Examples:

- `vscode`
- `vscode.commands`
- `vscode.window`
- `vscode.window.tabGroups`

The catalog builder combines runtime exploration with declaration-based OpenAPI projection:

- runtime exploration discovers callable members under the requested namespace root
- declaration projection enriches each callable with parameter, return, and component schema information
- unprojectable members are skipped rather than failing the whole catalog

Workspace plugin hosting and plugin UI surfaces were moved to the separate `nPlugins` extension package.
“Today the system is path-driven, not endpoint-hardcoded. We carry a symbolic VS Code API path through the transport. At runtime we resolve that path against the live vscode object for invocation; for docs we resolve the same path against the .d.ts declarations. Catalog docs now combine runtime exploration with declaration-based schemas so namespace roots can produce browseable pseudo-route documentation.”