import { DomainError, type Chantier, type Membership, type Profile, type Role } from "./types";

export type Permission =
  | "chantier:create"
  | "chantier:read"
  | "task:write"
  | "photo:write"
  | "document:write"
  | "time:write"
  | "export"
  | "team:read"
  | "demo:reset";

export function canCreateChantier(role: Role): boolean {
  return role === "conducteur";
}

export function canExport(role: Role): boolean {
  return role === "conducteur";
}

export function canMutateOperations(role: Role): boolean {
  return role === "conducteur" || role === "compagnon";
}

export function isReadOnly(role: Role): boolean {
  return role === "client";
}

export function canViewChantier(
  actor: Profile,
  chantier: Chantier,
  memberships: Membership[],
): boolean {
  if (actor.companyId !== chantier.companyId) return false;
  if (actor.role === "client") {
    return memberships.some(
      (membership) =>
        membership.chantierId === chantier.id &&
        membership.profileId === actor.id &&
        membership.relation === "client",
    );
  }
  return actor.role === "conducteur" || actor.role === "compagnon";
}

export function assertAllowed(
  actor: Profile,
  permission: Permission,
  context?: {
    chantier?: Chantier;
    memberships?: Membership[];
    targetProfileId?: string;
  },
): void {
  const deny = () => {
    throw new DomainError("Vous n'avez pas le droit de faire cette action.");
  };

  if (permission === "chantier:create" || permission === "document:write" || permission === "export" || permission === "demo:reset") {
    if (actor.role !== "conducteur") deny();
    return;
  }

  if (permission === "team:read") {
    if (actor.role === "client") deny();
    return;
  }

  if (permission === "time:write") {
    if (!canMutateOperations(actor.role)) deny();
    if (context?.targetProfileId && context.targetProfileId !== actor.id) deny();
    return;
  }

  if (permission === "chantier:read" || permission === "task:write" || permission === "photo:write") {
    const chantier = context?.chantier;
    const memberships = context?.memberships ?? [];
    if (!chantier || !canViewChantier(actor, chantier, memberships)) deny();
    if (permission !== "chantier:read" && !canMutateOperations(actor.role)) deny();
    return;
  }
}
