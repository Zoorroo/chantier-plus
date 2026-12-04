import { PEOPLE } from "./catalog";
import type { Database } from "../domain/types";

function quote(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

function nullable(value: string | null): string {
  return value === null ? "null" : quote(value);
}

function bool(value: boolean): string {
  return value ? "true" : "false";
}

function rows(values: string[]): string {
  return values.map((value) => `  (${value})`).join(",\n");
}

export function renderSeedSql(db: Database): string {
  const company = db.company;
  const users = PEOPLE.map((person) => {
    const profile = db.profiles.find((item) => item.email === person.email);
    if (!profile) throw new Error(`Profil manquant pour ${person.email}`);
    return { person, profile };
  });

  const userInserts = users
    .map(({ profile }) => {
      const meta = [
        `'provider', 'email'`,
        `'providers', jsonb_build_array('email')`,
        `'role', ${quote(profile.role)}`,
        `'company_id', ${quote(profile.companyId)}`,
        `'full_name', ${quote(profile.fullName)}`,
        `'first_name', ${quote(profile.firstName)}`,
        `'initials', ${quote(profile.initials)}`,
        `'avatar_color', ${quote(profile.avatarColor)}`,
      ].join(", ");
      return `insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  ${quote(profile.id)},
  'authenticated',
  'authenticated',
  ${quote(profile.email)},
  extensions.crypt(${quote("chantier-demo")}, extensions.gen_salt('bf')),
  now(),
  jsonb_build_object(${meta}),
  '{}'::jsonb,
  now(),
  now(),
  '', '', '', '', '',
  false,
  false
);

insert into auth.identities (
  id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at
) values (
  ${quote(profile.id)},
  ${quote(profile.id)},
  ${quote(profile.id)},
  jsonb_build_object('sub', ${quote(profile.id)}, 'email', ${quote(profile.email)}),
  'email',
  now(),
  now(),
  now()
);`;
    })
    .join("\n\n");

  const chantiers = rows(
    db.chantiers.map((chantier) =>
      [
        quote(chantier.id),
        quote(chantier.companyId),
        quote(chantier.name),
        quote(chantier.clientName),
        quote(chantier.address),
        quote(chantier.lots),
        quote(chantier.projectStart),
        quote(chantier.projectEnd),
        quote(chantier.phaseLabel),
        quote(chantier.phaseStart),
        quote(chantier.phaseEnd),
        quote(chantier.phaseColor),
        bool(chantier.showProgressOnBar),
        quote(chantier.status),
        String(chantier.delayDays),
        quote(chantier.nextStep),
        nullable(chantier.nextStepOn),
        quote(chantier.leadId),
        quote(chantier.shareToken),
        bool(chantier.boardGantt),
        String(chantier.listRank),
        quote(chantier.createdAt),
      ].join(", "),
    ),
  );

  const memberships = rows(
    db.memberships.map((membership) =>
      [quote(membership.chantierId), quote(membership.profileId), quote(membership.relation)].join(", "),
    ),
  );

  const tasks = rows(
    db.tasks.map((task) =>
      [
        quote(task.id),
        quote(task.chantierId),
        quote(task.lot),
        quote(task.title),
        quote(task.detail),
        nullable(task.assigneeId),
        nullable(task.dueOn),
        quote(task.status),
        quote(task.kind),
        nullable(task.createdBy),
        quote(task.createdAt),
        String(task.sortOrder),
        bool(task.showOnToday),
        nullable(task.todayColor),
      ].join(", "),
    ),
  );

  const photos = rows(
    db.photos.map((photo) =>
      [
        quote(photo.id),
        quote(photo.chantierId),
        nullable(photo.taskId),
        quote(photo.caption),
        String(photo.palette),
        nullable(photo.storagePath),
        nullable(photo.createdBy),
        quote(photo.createdAt),
      ].join(", "),
    ),
  );

  const documents = rows(
    db.documents.map((document) =>
      [
        quote(document.id),
        quote(document.chantierId),
        quote(document.name),
        quote(document.category),
        quote(document.createdAt),
      ].join(", "),
    ),
  );

  const entries = rows(
    db.entries.map((entry) =>
      [
        quote(entry.id),
        quote(entry.companyId),
        quote(entry.profileId),
        quote(entry.chantierId),
        quote(entry.startedAt),
        nullable(entry.endedAt),
        entry.hours === null ? "null" : String(entry.hours),
      ].join(", "),
    ),
  );

  const activities = rows(
    db.activities.map((activity) =>
      [
        quote(activity.id),
        quote(activity.chantierId),
        nullable(activity.actorId),
        nullable(activity.actorName),
        quote(activity.body),
        quote(activity.tone),
        quote(activity.createdAt),
      ].join(", "),
    ),
  );

  return `-- Generated from src/lib/data/seed.ts. Do not edit by hand.
-- Regenerate with: npm run generate:seed
-- Every mailbox below signs in with the password chantier-demo.
-- Profiles are created by private.handle_new_user from raw_app_meta_data.

insert into public.companies (id, name, city)
values (${quote(company.id)}, ${quote(company.name)}, ${quote(company.city)});

${userInserts}

insert into public.chantiers (
  id, company_id, name, client_name, address, lots, project_start, project_end,
  phase_label, phase_start, phase_end, phase_color, show_progress_on_bar, status,
  delay_days, next_step, next_step_on, lead_id, share_token, board_gantt, list_rank, created_at
) values
${chantiers};

insert into public.memberships (chantier_id, profile_id, relation) values
${memberships};

insert into public.tasks (
  id, chantier_id, lot, title, detail, assignee_id, due_on, status, kind,
  created_by, created_at, sort_order, show_on_today, today_color
) values
${tasks};

insert into public.photos (
  id, chantier_id, task_id, caption, palette, storage_path, created_by, created_at
) values
${photos};

insert into public.documents (id, chantier_id, name, category, created_at) values
${documents};

insert into public.time_entries (
  id, company_id, profile_id, chantier_id, started_at, ended_at, hours
) values
${entries};

insert into public.activities (
  id, chantier_id, actor_id, actor_name, body, tone, created_at
) values
${activities};
`;
}
