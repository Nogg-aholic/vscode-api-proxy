
export type HostTransport = (request: {
  path: readonly string[];
  args: readonly unknown[];
}) => Promise<unknown>;

export function createHttpHostTransport(endpoint: string): HostTransport {
  return async ({ path, args }) => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({ path, args }),
    });

    const payload = (await response.json()) as {
      ok: boolean;
      result?: unknown;
      error?: string;
    };

    if (!response.ok || !payload.ok) {
      throw new Error(payload.error || `Host call failed with status ${response.status}`);
    }

    return payload.result;
  };
}
