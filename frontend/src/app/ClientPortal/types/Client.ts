// Client types re-exported from the shared @/types modules.
// Kept as a local shim so existing ClientPortal imports keep working;
// new code can import straight from @/types.

export type { Client, CreateClientData } from '@/types/client';

export type { ProjectRef as Project, TeamProject } from '@/types/project';

export type { TeamRef as Team } from '@/types/team';

export type { EntityStatus as ClientStatus } from '@/types/common';
