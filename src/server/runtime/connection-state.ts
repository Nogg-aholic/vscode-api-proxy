export type ProxyConnectionTransport = 'fetch' | 'ws';

export type ProxyConnectionState = {
  id: string;
  transport: ProxyConnectionTransport;
  remoteAddress: string;
  path: string;
  connectedAt: string;
  lastSeenAt: string;
  requestCount: number;
  expiresAt?: string;
};

export class ProxyConnectionRegistry {
  private readonly connections = new Map<string, ProxyConnectionState>();

  list(): ProxyConnectionState[] {
    this.pruneExpired();
    return [...this.connections.values()].sort((left, right) => right.lastSeenAt.localeCompare(left.lastSeenAt));
  }

  upsert(connection: Omit<ProxyConnectionState, 'connectedAt' | 'lastSeenAt' | 'requestCount'> & Partial<Pick<ProxyConnectionState, 'connectedAt' | 'lastSeenAt' | 'requestCount'>>): ProxyConnectionState {
    const existing = this.connections.get(connection.id);
    const next: ProxyConnectionState = {
      id: connection.id,
      transport: connection.transport,
      remoteAddress: connection.remoteAddress,
      path: connection.path,
      connectedAt: connection.connectedAt ?? existing?.connectedAt ?? new Date().toISOString(),
      lastSeenAt: connection.lastSeenAt ?? new Date().toISOString(),
      requestCount: connection.requestCount ?? (existing?.requestCount ?? 0),
      expiresAt: connection.expiresAt ?? existing?.expiresAt,
    };
    this.connections.set(next.id, next);
    return next;
  }

  recordActivity(id: string): ProxyConnectionState | undefined {
    const existing = this.connections.get(id);
    if (!existing) {
      return undefined;
    }
    const next: ProxyConnectionState = {
      ...existing,
      lastSeenAt: new Date().toISOString(),
      requestCount: existing.requestCount + 1,
    };
    this.connections.set(id, next);
    return next;
  }

  remove(id: string): ProxyConnectionState | undefined {
    const existing = this.connections.get(id);
    if (existing) {
      this.connections.delete(id);
    }
    return existing;
  }

  clear(): void {
    this.connections.clear();
  }

  pruneExpired(now = new Date()): boolean {
    let removed = false;
    for (const [id, connection] of this.connections.entries()) {
      if (connection.expiresAt && new Date(connection.expiresAt).getTime() <= now.getTime()) {
        this.connections.delete(id);
        removed = true;
      }
    }
    return removed;
  }
}
