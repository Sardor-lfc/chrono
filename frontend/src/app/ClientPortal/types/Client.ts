// Client types - re-exported from shared types
// kept here for backward compatibility, new code should import from @/types

export type { Client, CreateClientData } from '@/types/client';

export type { ProjectRef as Project, TeamProject } from '@/types/project';

export type { TeamRef as Team } from '@/types/team';

export type { EntityStatus as ClientStatus } from '@/types/common';
