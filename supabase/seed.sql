-- Generated from src/lib/data/seed.ts. Do not edit by hand.
-- Regenerate with: npm run generate:seed
-- Every mailbox below signs in with the password chantier-demo.
-- Profiles are created by private.handle_new_user from raw_app_meta_data.

insert into public.companies (id, name, city)
values ('a0000000-0000-4000-8000-000000000001', 'Bâti Alpes', 'Annecy');

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000001',
  'authenticated',
  'authenticated',
  'camille.bernard@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'conducteur', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Camille Bernard', 'first_name', 'Camille', 'initials', 'CB', 'avatar_color', '#FEC84B'),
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
  'a1000000-0000-4000-8000-000000000001',
  'a1000000-0000-4000-8000-000000000001',
  'a1000000-0000-4000-8000-000000000001',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000001', 'email', 'camille.bernard@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000002',
  'authenticated',
  'authenticated',
  'ines.robert@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'conducteur', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Inès Robert', 'first_name', 'Inès', 'initials', 'IR', 'avatar_color', '#2F5BEA'),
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
  'a1000000-0000-4000-8000-000000000002',
  'a1000000-0000-4000-8000-000000000002',
  'a1000000-0000-4000-8000-000000000002',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000002', 'email', 'ines.robert@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000003',
  'authenticated',
  'authenticated',
  'yanis.khelifi@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Yanis Khelifi', 'first_name', 'Yanis', 'initials', 'YK', 'avatar_color', '#12B76A'),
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
  'a1000000-0000-4000-8000-000000000003',
  'a1000000-0000-4000-8000-000000000003',
  'a1000000-0000-4000-8000-000000000003',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000003', 'email', 'yanis.khelifi@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000004',
  'authenticated',
  'authenticated',
  'marc.duval@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Marc Duval', 'first_name', 'Marc', 'initials', 'MD', 'avatar_color', '#7A5AF8'),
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
  'a1000000-0000-4000-8000-000000000004',
  'a1000000-0000-4000-8000-000000000004',
  'a1000000-0000-4000-8000-000000000004',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000004', 'email', 'marc.duval@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000005',
  'authenticated',
  'authenticated',
  'lea.morel@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Léa Morel', 'first_name', 'Léa', 'initials', 'LM', 'avatar_color', '#0BA5EC'),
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
  'a1000000-0000-4000-8000-000000000005',
  'a1000000-0000-4000-8000-000000000005',
  'a1000000-0000-4000-8000-000000000005',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000005', 'email', 'lea.morel@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000006',
  'authenticated',
  'authenticated',
  'hugo.perrin@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Hugo Perrin', 'first_name', 'Hugo', 'initials', 'HP', 'avatar_color', '#F79009'),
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
  'a1000000-0000-4000-8000-000000000006',
  'a1000000-0000-4000-8000-000000000006',
  'a1000000-0000-4000-8000-000000000006',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000006', 'email', 'hugo.perrin@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000007',
  'authenticated',
  'authenticated',
  'chloe.fabre@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Chloé Fabre', 'first_name', 'Chloé', 'initials', 'CF', 'avatar_color', '#667085'),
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
  'a1000000-0000-4000-8000-000000000007',
  'a1000000-0000-4000-8000-000000000007',
  'a1000000-0000-4000-8000-000000000007',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000007', 'email', 'chloe.fabre@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000008',
  'authenticated',
  'authenticated',
  'adam.benali@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Adam Benali', 'first_name', 'Adam', 'initials', 'AB', 'avatar_color', '#2F5BEA'),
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
  'a1000000-0000-4000-8000-000000000008',
  'a1000000-0000-4000-8000-000000000008',
  'a1000000-0000-4000-8000-000000000008',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000008', 'email', 'adam.benali@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-000000000009',
  'authenticated',
  'authenticated',
  'sarah.nguyen@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Sarah Nguyen', 'first_name', 'Sarah', 'initials', 'SN', 'avatar_color', '#12B76A'),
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
  'a1000000-0000-4000-8000-000000000009',
  'a1000000-0000-4000-8000-000000000009',
  'a1000000-0000-4000-8000-000000000009',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-000000000009', 'email', 'sarah.nguyen@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-00000000000a',
  'authenticated',
  'authenticated',
  'julien.costa@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Julien Costa', 'first_name', 'Julien', 'initials', 'JC', 'avatar_color', '#7A5AF8'),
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
  'a1000000-0000-4000-8000-00000000000a',
  'a1000000-0000-4000-8000-00000000000a',
  'a1000000-0000-4000-8000-00000000000a',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-00000000000a', 'email', 'julien.costa@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-00000000000b',
  'authenticated',
  'authenticated',
  'manon.leroy@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Manon Leroy', 'first_name', 'Manon', 'initials', 'ML', 'avatar_color', '#0BA5EC'),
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
  'a1000000-0000-4000-8000-00000000000b',
  'a1000000-0000-4000-8000-00000000000b',
  'a1000000-0000-4000-8000-00000000000b',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-00000000000b', 'email', 'manon.leroy@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-00000000000c',
  'authenticated',
  'authenticated',
  'karim.haddad@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Karim Haddad', 'first_name', 'Karim', 'initials', 'KH', 'avatar_color', '#F04438'),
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
  'a1000000-0000-4000-8000-00000000000c',
  'a1000000-0000-4000-8000-00000000000c',
  'a1000000-0000-4000-8000-00000000000c',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-00000000000c', 'email', 'karim.haddad@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-00000000000d',
  'authenticated',
  'authenticated',
  'emilie.rousseau@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Émilie Rousseau', 'first_name', 'Émilie', 'initials', 'ER', 'avatar_color', '#F79009'),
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
  'a1000000-0000-4000-8000-00000000000d',
  'a1000000-0000-4000-8000-00000000000d',
  'a1000000-0000-4000-8000-00000000000d',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-00000000000d', 'email', 'emilie.rousseau@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-00000000000e',
  'authenticated',
  'authenticated',
  'thomas.girard@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'compagnon', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Thomas Girard', 'first_name', 'Thomas', 'initials', 'TG', 'avatar_color', '#667085'),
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
  'a1000000-0000-4000-8000-00000000000e',
  'a1000000-0000-4000-8000-00000000000e',
  'a1000000-0000-4000-8000-00000000000e',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-00000000000e', 'email', 'thomas.girard@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, email_change, email_change_token_new, email_change_token_current, recovery_token,
  is_sso_user, is_anonymous
) values (
  '00000000-0000-0000-0000-000000000000',
  'a1000000-0000-4000-8000-00000000000f',
  'authenticated',
  'authenticated',
  'claire.tilleul@chantierplus.demo',
  extensions.crypt('chantier-demo', extensions.gen_salt('bf')),
  now(),
  jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email'), 'role', 'client', 'company_id', 'a0000000-0000-4000-8000-000000000001', 'full_name', 'Claire Tilleul', 'first_name', 'Claire', 'initials', 'CT', 'avatar_color', '#FEC84B'),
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
  'a1000000-0000-4000-8000-00000000000f',
  'a1000000-0000-4000-8000-00000000000f',
  'a1000000-0000-4000-8000-00000000000f',
  jsonb_build_object('sub', 'a1000000-0000-4000-8000-00000000000f', 'email', 'claire.tilleul@chantierplus.demo'),
  'email',
  now(),
  now(),
  now()
);

insert into public.chantiers (
  id, company_id, name, client_name, address, lots, project_start, project_end,
  phase_label, phase_start, phase_end, phase_color, show_progress_on_bar, status,
  delay_days, next_step, next_step_on, lead_id, share_token, board_gantt, list_rank, created_at
) values
  ('b1000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000001', 'Résidence Les Tilleuls', 'SCI Tilleuls', '12 rue des Tilleuls, Annecy', 'Gros œuvre, charpente, couverture', '2025-09-02', '2026-03-31', 'Gros œuvre', '2025-11-03', '2025-12-21', '#2F5BEA', true, 'on_track', 0, 'Dalle R+1', '2025-11-21', 'a1000000-0000-4000-8000-000000000001', 'suivi-tilleuls-demo', true, 1, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000002', 'a0000000-0000-4000-8000-000000000001', 'Maison Perret', 'Particulier', '8 chemin des Écureuils, Annecy', 'Second œuvre, menuiseries', '2025-08-18', '2026-02-27', 'Second œuvre', '2025-11-10', '2025-12-07', '#7A5AF8', false, 'watch', 0, 'Menuiseries', '2025-11-22', 'a1000000-0000-4000-8000-000000000003', 'suivi-perret-demo', true, 2, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000003', 'a0000000-0000-4000-8000-000000000001', 'École de Seynod', 'Commune', '4 avenue de la Mairie, Seynod', 'Désamiantage, démolition', '2025-10-06', '2026-06-30', 'Désamiantage puis démolition', '2025-11-24', '2026-01-11', '#F79009', false, 'delayed', 4, 'Désamiantage', '2025-11-25', 'a1000000-0000-4000-8000-000000000002', 'suivi-seynod-demo', true, 3, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000004', 'a0000000-0000-4000-8000-000000000001', 'Bureaux Arve', 'SCI Arve', '22 quai de la Tournette, Annecy', 'Réception, levée de réserves', '2025-06-02', '2025-11-28', 'Réception', '2025-11-03', '2025-11-23', '#12B76A', false, 'reception', 0, 'PV de réception', '2025-11-21', 'a1000000-0000-4000-8000-000000000001', 'suivi-arve-demo', true, 4, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000005', 'a0000000-0000-4000-8000-000000000001', 'Chalet Bouvier', 'Famille Bouvier', 'Chemin du Col, Le Semnoz', 'Charpente, couverture', '2025-09-15', '2026-04-30', 'Charpente', '2025-12-01', '2026-01-04', '#0BA5EC', false, 'on_track', 0, 'Livraison fermettes', '2025-11-26', 'a1000000-0000-4000-8000-000000000004', 'suivi-bouvier-demo', true, 5, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000006', 'a0000000-0000-4000-8000-000000000001', 'Atelier Fontaine', 'Fontaine Métal', 'Zone des Îles, Annecy', 'Gros œuvre', '2025-10-20', '2026-08-31', 'En attente permis', '2025-12-15', '2026-01-11', '#98A2B3', false, 'permit', 0, 'Instruction du permis', '2025-12-15', 'a1000000-0000-4000-8000-00000000000e', 'suivi-fontaine-demo', true, 6, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000007', 'a0000000-0000-4000-8000-000000000001', 'Immeuble Pré Billy', 'SCCV Pré Billy', 'Pré Billy, Pringy', 'Gros œuvre, second œuvre', '2025-07-07', '2026-05-29', 'Second œuvre', '2025-11-17', '2025-12-28', '#7A5AF8', false, 'on_track', 0, 'Cloisons R+2', '2025-11-27', 'a1000000-0000-4000-8000-000000000005', 'suivi-prebilly-demo', false, 7, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000008', 'a0000000-0000-4000-8000-000000000001', 'Villa Duingt', 'Particulier', '3 route du Lac, Duingt', 'Réception', '2025-05-12', '2025-11-30', 'Réception', '2025-11-03', '2025-11-23', '#12B76A', false, 'reception', 0, 'Levée des réserves', '2025-11-28', 'a1000000-0000-4000-8000-000000000002', 'suivi-villa-demo', false, 8, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-000000000009', 'a0000000-0000-4000-8000-000000000001', 'Gymnase Poisy', 'Commune de Poisy', 'Rue des Sports, Poisy', 'Gros œuvre', '2025-11-03', '2026-09-30', 'Installation', '2025-11-24', '2026-01-11', '#2F5BEA', false, 'on_track', 0, 'Installation de chantier', '2025-11-24', 'a1000000-0000-4000-8000-000000000003', 'suivi-gymnase-demo', false, 9, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-00000000000a', 'a0000000-0000-4000-8000-000000000001', 'Mairie de Sillingy', 'Commune de Sillingy', 'Place de la Mairie, Sillingy', 'Toiture, façades', '2025-11-10', '2026-04-15', 'Échafaudage', '2025-11-17', '2026-01-04', '#0BA5EC', false, 'on_track', 0, 'Montage échafaudage', '2025-11-26', 'a1000000-0000-4000-8000-000000000001', 'suivi-mairie-demo', false, 10, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-00000000000b', 'a0000000-0000-4000-8000-000000000001', 'Résidence Semnoz', 'SCI Semnoz', 'Avenue du Rhône, Annecy', 'Gros œuvre, charpente', '2025-09-29', '2026-07-31', 'Élévation', '2025-11-10', '2025-12-21', '#F79009', false, 'on_track', 0, 'Voiles R+3', '2025-11-28', 'a1000000-0000-4000-8000-000000000002', 'suivi-semnoz-demo', false, 11, '2025-11-01T08:00:00.000Z'),
  ('b1000000-0000-4000-8000-00000000000c', 'a0000000-0000-4000-8000-000000000001', 'Hangar Vovray', 'Transports Vovray', 'ZI de Vovray, Annecy', 'Dallage, structure métallique', '2025-11-17', '2026-03-31', 'Préparation', '2025-12-01', '2026-01-11', '#98A2B3', false, 'on_track', 0, 'Terrassement', '2025-11-27', 'a1000000-0000-4000-8000-000000000004', 'suivi-hangar-demo', false, 12, '2025-11-01T08:00:00.000Z');

insert into public.memberships (chantier_id, profile_id, relation) values
  ('b1000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-00000000000f', 'client');

insert into public.tasks (
  id, chantier_id, lot, title, detail, assignee_id, due_on, status, kind,
  created_by, created_at, sort_order, show_on_today, today_color
) values
  ('c1000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Ferraillage dalle R+1', 'Équipe Marc · terminé lun.', 'a1000000-0000-4000-8000-000000000004', '2025-11-17', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 1, false, null),
  ('c1000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Réservations gaines techniques', 'Plombier · terminé mar.', null, '2025-11-18', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 2, false, null),
  ('c1000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Coulage dalle R+1', 'Ven. 21/11 · toupie réservée 7 h', 'a1000000-0000-4000-8000-000000000004', '2025-11-21', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 3, true, 'blue'),
  ('c1000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Contrôle bureau de contrôle', 'Avant coulage · à confirmer', 'a1000000-0000-4000-8000-000000000002', '2025-11-21', 'to_confirm', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 4, false, null),
  ('c1000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Lever réserve : joint de dilatation', 'Ajoutée par Inès · photo jointe', 'a1000000-0000-4000-8000-000000000002', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000002', '2025-11-01T08:00:00.000Z', 5, false, null),
  ('c1000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Coulage des semelles', 'Équipe Marc · terminé le 3/11', 'a1000000-0000-4000-8000-000000000004', '2025-11-03', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 6, false, null),
  ('c1000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Élévation murs RDC', 'Équipe Marc · terminé le 7/11', 'a1000000-0000-4000-8000-000000000004', '2025-11-07', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 7, false, null),
  ('c1000000-0000-4000-8000-000000000008', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Plancher haut RDC', 'Terminé le 12/11', 'a1000000-0000-4000-8000-000000000004', '2025-11-12', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 8, false, null),
  ('c1000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000001', 'Gros œuvre', 'Voiles cage d''escalier', 'Terminé le 14/11', 'a1000000-0000-4000-8000-000000000006', '2025-11-14', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 9, false, null),
  ('c1000000-0000-4000-8000-00000000000a', 'b1000000-0000-4000-8000-000000000002', 'Second œuvre', 'Livraison menuiseries 10 h', 'Quincaillerie confirmée', 'a1000000-0000-4000-8000-000000000003', '2025-11-21', 'planned', 'task', 'a1000000-0000-4000-8000-000000000003', '2025-11-01T08:00:00.000Z', 1, true, 'amber'),
  ('c1000000-0000-4000-8000-00000000000b', 'b1000000-0000-4000-8000-000000000002', 'Second œuvre', 'Relancer plaquiste', 'Relance envoyée mercredi', 'a1000000-0000-4000-8000-000000000003', '2025-11-19', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 2, true, 'red'),
  ('c1000000-0000-4000-8000-00000000000c', 'b1000000-0000-4000-8000-000000000003', 'Désamiantage', 'Désamiantage zone A', 'Entreprise spécialisée · zone confinée', 'a1000000-0000-4000-8000-000000000002', '2025-11-17', 'planned', 'task', 'a1000000-0000-4000-8000-000000000002', '2025-11-01T08:00:00.000Z', 1, false, null),
  ('c1000000-0000-4000-8000-00000000000d', 'b1000000-0000-4000-8000-000000000004', 'Réception', 'Réception électricité', 'Consuel obtenu', 'a1000000-0000-4000-8000-000000000007', '2025-11-21', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 1, true, 'green'),
  ('c1000000-0000-4000-8000-00000000000e', 'b1000000-0000-4000-8000-000000000001', 'Charpente', 'Décoffrage des poteaux', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-00000000000f', 'b1000000-0000-4000-8000-000000000001', 'Couverture', 'Pose des armatures', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000010', 'b1000000-0000-4000-8000-000000000001', 'Logistique', 'Reprise d''enduit', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000011', 'b1000000-0000-4000-8000-000000000001', 'Installations', 'Étanchéité des relevés', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-000000000012', 'b1000000-0000-4000-8000-000000000001', 'Finitions', 'Pose des bastaings', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-000000000013', 'b1000000-0000-4000-8000-000000000001', 'Charpente', 'Traitement de charpente', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-000000000014', 'b1000000-0000-4000-8000-000000000001', 'Couverture', 'Liteaunage', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000009', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 106, false, null),
  ('c1000000-0000-4000-8000-000000000015', 'b1000000-0000-4000-8000-000000000001', 'Logistique', 'Pose des tuiles', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-00000000000a', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 107, false, null),
  ('c1000000-0000-4000-8000-000000000016', 'b1000000-0000-4000-8000-000000000001', 'Installations', 'Scellement des garde-corps', 'Terminé · lot installations', 'a1000000-0000-4000-8000-00000000000b', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 108, false, null),
  ('c1000000-0000-4000-8000-000000000017', 'b1000000-0000-4000-8000-000000000001', 'Finitions', 'Trémie d''escalier', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-00000000000c', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 109, false, null),
  ('c1000000-0000-4000-8000-000000000018', 'b1000000-0000-4000-8000-000000000001', 'Charpente', 'Réservation plomberie', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-00000000000d', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 110, false, null),
  ('c1000000-0000-4000-8000-000000000019', 'b1000000-0000-4000-8000-000000000001', 'Logistique', 'Gainage électrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-00000000001a', 'b1000000-0000-4000-8000-000000000001', 'Installations', 'Test d''étanchéité', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-00000000001b', 'b1000000-0000-4000-8000-000000000001', 'Finitions', 'Nettoyage de fin de poste', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-00000000001c', 'b1000000-0000-4000-8000-000000000001', 'Charpente', 'Implantation géomètre', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-00000000001d', 'b1000000-0000-4000-8000-000000000001', 'Couverture', 'Contrôle altimétrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-00000000001e', 'b1000000-0000-4000-8000-000000000002', 'Charpente', 'Livraison d''agglos', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-00000000001f', 'b1000000-0000-4000-8000-000000000002', 'Couverture', 'Pose des linteaux', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000020', 'b1000000-0000-4000-8000-000000000002', 'Logistique', 'Coulage de longrine', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000021', 'b1000000-0000-4000-8000-000000000002', 'Installations', 'Ferraillage des semelles', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-000000000022', 'b1000000-0000-4000-8000-000000000002', 'Finitions', 'Pose de l''échafaudage', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-000000000023', 'b1000000-0000-4000-8000-000000000002', 'Charpente', 'Bâchage de la façade', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-000000000024', 'b1000000-0000-4000-8000-000000000002', 'Couverture', 'Réglage des huisseries', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000009', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 106, false, null),
  ('c1000000-0000-4000-8000-000000000025', 'b1000000-0000-4000-8000-000000000002', 'Logistique', 'Contrôle des aplombs', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-00000000000a', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 107, false, null),
  ('c1000000-0000-4000-8000-000000000026', 'b1000000-0000-4000-8000-000000000002', 'Installations', 'Coffrage des voiles', 'Terminé · lot installations', 'a1000000-0000-4000-8000-00000000000b', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 108, false, null),
  ('c1000000-0000-4000-8000-000000000027', 'b1000000-0000-4000-8000-000000000002', 'Finitions', 'Décoffrage des poteaux', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-00000000000c', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 109, false, null),
  ('c1000000-0000-4000-8000-000000000028', 'b1000000-0000-4000-8000-000000000002', 'Charpente', 'Pose des armatures', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-00000000000d', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 110, false, null),
  ('c1000000-0000-4000-8000-000000000029', 'b1000000-0000-4000-8000-000000000002', 'Réserves', 'Fissure d''angle au RDC', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000003', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-00000000002a', 'b1000000-0000-4000-8000-000000000002', 'Réserves', 'Enduit cloqué en façade', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000003', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 301, false, null),
  ('c1000000-0000-4000-8000-00000000002b', 'b1000000-0000-4000-8000-000000000002', 'Logistique', 'Reprise d''enduit', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-00000000002c', 'b1000000-0000-4000-8000-000000000002', 'Installations', 'Étanchéité des relevés', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-00000000002d', 'b1000000-0000-4000-8000-000000000002', 'Finitions', 'Pose des bastaings', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-00000000002e', 'b1000000-0000-4000-8000-000000000002', 'Charpente', 'Traitement de charpente', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-00000000002f', 'b1000000-0000-4000-8000-000000000002', 'Couverture', 'Liteaunage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-000000000030', 'b1000000-0000-4000-8000-000000000002', 'Logistique', 'Pose des tuiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-000000000031', 'b1000000-0000-4000-8000-000000000002', 'Installations', 'Scellement des garde-corps', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-000000000032', 'b1000000-0000-4000-8000-000000000002', 'Finitions', 'Trémie d''escalier', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-000000000033', 'b1000000-0000-4000-8000-000000000002', 'Charpente', 'Réservation plomberie', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-000000000034', 'b1000000-0000-4000-8000-000000000002', 'Couverture', 'Gainage électrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-000000000035', 'b1000000-0000-4000-8000-000000000003', 'Charpente', 'Test d''étanchéité', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-000000000036', 'b1000000-0000-4000-8000-000000000003', 'Couverture', 'Nettoyage de fin de poste', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000037', 'b1000000-0000-4000-8000-000000000003', 'Logistique', 'Implantation géomètre', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000038', 'b1000000-0000-4000-8000-000000000003', 'Réserves', 'Menuiserie qui frotte', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000002', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-000000000039', 'b1000000-0000-4000-8000-000000000003', 'Logistique', 'Contrôle altimétrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-00000000003a', 'b1000000-0000-4000-8000-000000000003', 'Installations', 'Livraison d''agglos', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-00000000003b', 'b1000000-0000-4000-8000-000000000003', 'Finitions', 'Pose des linteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-00000000003c', 'b1000000-0000-4000-8000-000000000003', 'Charpente', 'Coulage de longrine', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-00000000003d', 'b1000000-0000-4000-8000-000000000003', 'Couverture', 'Ferraillage des semelles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-00000000003e', 'b1000000-0000-4000-8000-000000000003', 'Logistique', 'Pose de l''échafaudage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-00000000003f', 'b1000000-0000-4000-8000-000000000003', 'Installations', 'Bâchage de la façade', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-000000000040', 'b1000000-0000-4000-8000-000000000003', 'Finitions', 'Réglage des huisseries', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-000000000041', 'b1000000-0000-4000-8000-000000000003', 'Charpente', 'Contrôle des aplombs', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-000000000042', 'b1000000-0000-4000-8000-000000000003', 'Couverture', 'Coffrage des voiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-000000000043', 'b1000000-0000-4000-8000-000000000003', 'Logistique', 'Décoffrage des poteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000e', '2025-12-02', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 410, false, null),
  ('c1000000-0000-4000-8000-000000000044', 'b1000000-0000-4000-8000-000000000003', 'Installations', 'Pose des armatures', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000001', '2025-12-03', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 411, false, null),
  ('c1000000-0000-4000-8000-000000000045', 'b1000000-0000-4000-8000-000000000003', 'Finitions', 'Reprise d''enduit', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000002', '2025-12-04', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 412, false, null),
  ('c1000000-0000-4000-8000-000000000046', 'b1000000-0000-4000-8000-000000000003', 'Charpente', 'Étanchéité des relevés', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000003', '2025-12-05', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 413, false, null),
  ('c1000000-0000-4000-8000-000000000047', 'b1000000-0000-4000-8000-000000000003', 'Couverture', 'Pose des bastaings', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-12-06', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 414, false, null),
  ('c1000000-0000-4000-8000-000000000048', 'b1000000-0000-4000-8000-000000000003', 'Logistique', 'Traitement de charpente', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-12-07', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 415, false, null),
  ('c1000000-0000-4000-8000-000000000049', 'b1000000-0000-4000-8000-000000000003', 'Installations', 'Liteaunage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-12-08', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 416, false, null),
  ('c1000000-0000-4000-8000-00000000004a', 'b1000000-0000-4000-8000-000000000003', 'Finitions', 'Pose des tuiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-12-09', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 417, false, null),
  ('c1000000-0000-4000-8000-00000000004b', 'b1000000-0000-4000-8000-000000000003', 'Charpente', 'Scellement des garde-corps', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-12-10', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 418, false, null),
  ('c1000000-0000-4000-8000-00000000004c', 'b1000000-0000-4000-8000-000000000003', 'Couverture', 'Trémie d''escalier', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-12-11', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 419, false, null),
  ('c1000000-0000-4000-8000-00000000004d', 'b1000000-0000-4000-8000-000000000004', 'Charpente', 'Réservation plomberie', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-00000000004e', 'b1000000-0000-4000-8000-000000000004', 'Couverture', 'Gainage électrique', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-00000000004f', 'b1000000-0000-4000-8000-000000000004', 'Logistique', 'Test d''étanchéité', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000050', 'b1000000-0000-4000-8000-000000000004', 'Installations', 'Nettoyage de fin de poste', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-000000000051', 'b1000000-0000-4000-8000-000000000004', 'Finitions', 'Implantation géomètre', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-000000000052', 'b1000000-0000-4000-8000-000000000004', 'Charpente', 'Contrôle altimétrique', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-000000000053', 'b1000000-0000-4000-8000-000000000004', 'Couverture', 'Livraison d''agglos', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000009', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 106, false, null),
  ('c1000000-0000-4000-8000-000000000054', 'b1000000-0000-4000-8000-000000000004', 'Logistique', 'Pose des linteaux', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-00000000000a', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 107, false, null),
  ('c1000000-0000-4000-8000-000000000055', 'b1000000-0000-4000-8000-000000000004', 'Installations', 'Coulage de longrine', 'Terminé · lot installations', 'a1000000-0000-4000-8000-00000000000b', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 108, false, null),
  ('c1000000-0000-4000-8000-000000000056', 'b1000000-0000-4000-8000-000000000004', 'Finitions', 'Ferraillage des semelles', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-00000000000c', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 109, false, null),
  ('c1000000-0000-4000-8000-000000000057', 'b1000000-0000-4000-8000-000000000004', 'Charpente', 'Pose de l''échafaudage', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-00000000000d', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 110, false, null),
  ('c1000000-0000-4000-8000-000000000058', 'b1000000-0000-4000-8000-000000000004', 'Couverture', 'Bâchage de la façade', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-00000000000e', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 111, false, null),
  ('c1000000-0000-4000-8000-000000000059', 'b1000000-0000-4000-8000-000000000004', 'Logistique', 'Réglage des huisseries', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000001', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 112, false, null),
  ('c1000000-0000-4000-8000-00000000005a', 'b1000000-0000-4000-8000-000000000004', 'Installations', 'Contrôle des aplombs', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000002', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 113, false, null),
  ('c1000000-0000-4000-8000-00000000005b', 'b1000000-0000-4000-8000-000000000004', 'Finitions', 'Coffrage des voiles', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 114, false, null),
  ('c1000000-0000-4000-8000-00000000005c', 'b1000000-0000-4000-8000-000000000004', 'Charpente', 'Décoffrage des poteaux', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 115, false, null),
  ('c1000000-0000-4000-8000-00000000005d', 'b1000000-0000-4000-8000-000000000004', 'Couverture', 'Pose des armatures', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 116, false, null),
  ('c1000000-0000-4000-8000-00000000005e', 'b1000000-0000-4000-8000-000000000004', 'Logistique', 'Reprise d''enduit', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 117, false, null),
  ('c1000000-0000-4000-8000-00000000005f', 'b1000000-0000-4000-8000-000000000004', 'Réserves', 'Garde-corps mal scellé', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000001', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-000000000060', 'b1000000-0000-4000-8000-000000000004', 'Logistique', 'Étanchéité des relevés', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-000000000061', 'b1000000-0000-4000-8000-000000000004', 'Installations', 'Pose des bastaings', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-000000000062', 'b1000000-0000-4000-8000-000000000005', 'Charpente', 'Traitement de charpente', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-000000000063', 'b1000000-0000-4000-8000-000000000005', 'Couverture', 'Liteaunage', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000064', 'b1000000-0000-4000-8000-000000000005', 'Logistique', 'Pose des tuiles', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000065', 'b1000000-0000-4000-8000-000000000005', 'Installations', 'Scellement des garde-corps', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-000000000066', 'b1000000-0000-4000-8000-000000000005', 'Finitions', 'Trémie d''escalier', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-000000000067', 'b1000000-0000-4000-8000-000000000005', 'Charpente', 'Réservation plomberie', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-000000000068', 'b1000000-0000-4000-8000-000000000005', 'Couverture', 'Gainage électrique', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000009', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 106, false, null),
  ('c1000000-0000-4000-8000-000000000069', 'b1000000-0000-4000-8000-000000000005', 'Logistique', 'Test d''étanchéité', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-00000000000a', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 107, false, null),
  ('c1000000-0000-4000-8000-00000000006a', 'b1000000-0000-4000-8000-000000000005', 'Réserves', 'Infiltration en toiture', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000004', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-00000000006b', 'b1000000-0000-4000-8000-000000000005', 'Couverture', 'Livraison d''agglos en retard', 'Échéance dépassée', 'a1000000-0000-4000-8000-000000000004', '2025-11-18', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 200, false, null),
  ('c1000000-0000-4000-8000-00000000006c', 'b1000000-0000-4000-8000-000000000005', 'Logistique', 'Nettoyage de fin de poste', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-00000000006d', 'b1000000-0000-4000-8000-000000000005', 'Installations', 'Implantation géomètre', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-00000000006e', 'b1000000-0000-4000-8000-000000000005', 'Finitions', 'Contrôle altimétrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-00000000006f', 'b1000000-0000-4000-8000-000000000005', 'Charpente', 'Livraison d''agglos', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-000000000070', 'b1000000-0000-4000-8000-000000000005', 'Couverture', 'Pose des linteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-000000000071', 'b1000000-0000-4000-8000-000000000005', 'Logistique', 'Coulage de longrine', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-000000000072', 'b1000000-0000-4000-8000-000000000005', 'Installations', 'Ferraillage des semelles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-000000000073', 'b1000000-0000-4000-8000-000000000005', 'Finitions', 'Pose de l''échafaudage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-000000000074', 'b1000000-0000-4000-8000-000000000005', 'Charpente', 'Bâchage de la façade', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-000000000075', 'b1000000-0000-4000-8000-000000000005', 'Couverture', 'Réglage des huisseries', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-000000000076', 'b1000000-0000-4000-8000-000000000006', 'Charpente', 'Contrôle des aplombs', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-000000000077', 'b1000000-0000-4000-8000-000000000006', 'Couverture', 'Coffrage des voiles', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000078', 'b1000000-0000-4000-8000-000000000006', 'Logistique', 'Décoffrage des poteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-000000000079', 'b1000000-0000-4000-8000-000000000006', 'Installations', 'Pose des armatures', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-00000000007a', 'b1000000-0000-4000-8000-000000000006', 'Finitions', 'Reprise d''enduit', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-00000000007b', 'b1000000-0000-4000-8000-000000000006', 'Charpente', 'Étanchéité des relevés', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-00000000007c', 'b1000000-0000-4000-8000-000000000006', 'Couverture', 'Pose des bastaings', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-00000000007d', 'b1000000-0000-4000-8000-000000000006', 'Logistique', 'Traitement de charpente', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-00000000007e', 'b1000000-0000-4000-8000-000000000006', 'Installations', 'Liteaunage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-00000000007f', 'b1000000-0000-4000-8000-000000000006', 'Finitions', 'Pose des tuiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-000000000080', 'b1000000-0000-4000-8000-000000000006', 'Charpente', 'Scellement des garde-corps', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-000000000081', 'b1000000-0000-4000-8000-000000000006', 'Couverture', 'Trémie d''escalier', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-000000000082', 'b1000000-0000-4000-8000-000000000007', 'Charpente', 'Réservation plomberie', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-000000000083', 'b1000000-0000-4000-8000-000000000007', 'Couverture', 'Gainage électrique', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000084', 'b1000000-0000-4000-8000-000000000007', 'Logistique', 'Test d''étanchéité', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000085', 'b1000000-0000-4000-8000-000000000007', 'Installations', 'Nettoyage de fin de poste', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-000000000086', 'b1000000-0000-4000-8000-000000000007', 'Finitions', 'Implantation géomètre', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-000000000087', 'b1000000-0000-4000-8000-000000000007', 'Charpente', 'Contrôle altimétrique', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-000000000088', 'b1000000-0000-4000-8000-000000000007', 'Réserves', 'Carrelage sonnant', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000005', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-000000000089', 'b1000000-0000-4000-8000-000000000007', 'Couverture', 'Validation du bureau de contrôle', 'Échéance dépassée', 'a1000000-0000-4000-8000-000000000005', '2025-11-20', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 200, false, null),
  ('c1000000-0000-4000-8000-00000000008a', 'b1000000-0000-4000-8000-000000000007', 'Logistique', 'Livraison d''agglos', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-00000000008b', 'b1000000-0000-4000-8000-000000000007', 'Installations', 'Pose des linteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-00000000008c', 'b1000000-0000-4000-8000-000000000007', 'Finitions', 'Coulage de longrine', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-00000000008d', 'b1000000-0000-4000-8000-000000000007', 'Charpente', 'Ferraillage des semelles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-00000000008e', 'b1000000-0000-4000-8000-000000000007', 'Couverture', 'Pose de l''échafaudage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-00000000008f', 'b1000000-0000-4000-8000-000000000007', 'Logistique', 'Bâchage de la façade', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-000000000090', 'b1000000-0000-4000-8000-000000000007', 'Installations', 'Réglage des huisseries', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-000000000091', 'b1000000-0000-4000-8000-000000000007', 'Finitions', 'Contrôle des aplombs', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-000000000092', 'b1000000-0000-4000-8000-000000000007', 'Charpente', 'Coffrage des voiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-000000000093', 'b1000000-0000-4000-8000-000000000007', 'Couverture', 'Décoffrage des poteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-000000000094', 'b1000000-0000-4000-8000-000000000007', 'Logistique', 'Pose des armatures', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000e', '2025-12-02', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 410, false, null),
  ('c1000000-0000-4000-8000-000000000095', 'b1000000-0000-4000-8000-000000000007', 'Installations', 'Reprise d''enduit', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000001', '2025-12-03', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 411, false, null),
  ('c1000000-0000-4000-8000-000000000096', 'b1000000-0000-4000-8000-000000000008', 'Charpente', 'Étanchéité des relevés', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-000000000097', 'b1000000-0000-4000-8000-000000000008', 'Couverture', 'Pose des bastaings', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-000000000098', 'b1000000-0000-4000-8000-000000000008', 'Logistique', 'Traitement de charpente', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-000000000099', 'b1000000-0000-4000-8000-000000000008', 'Installations', 'Liteaunage', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-00000000009a', 'b1000000-0000-4000-8000-000000000008', 'Finitions', 'Pose des tuiles', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-00000000009b', 'b1000000-0000-4000-8000-000000000008', 'Charpente', 'Scellement des garde-corps', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-00000000009c', 'b1000000-0000-4000-8000-000000000008', 'Couverture', 'Trémie d''escalier', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000009', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 106, false, null),
  ('c1000000-0000-4000-8000-00000000009d', 'b1000000-0000-4000-8000-000000000008', 'Logistique', 'Réservation plomberie', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-00000000000a', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 107, false, null),
  ('c1000000-0000-4000-8000-00000000009e', 'b1000000-0000-4000-8000-000000000008', 'Installations', 'Gainage électrique', 'Terminé · lot installations', 'a1000000-0000-4000-8000-00000000000b', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 108, false, null),
  ('c1000000-0000-4000-8000-00000000009f', 'b1000000-0000-4000-8000-000000000008', 'Finitions', 'Test d''étanchéité', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-00000000000c', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 109, false, null),
  ('c1000000-0000-4000-8000-0000000000a0', 'b1000000-0000-4000-8000-000000000008', 'Charpente', 'Nettoyage de fin de poste', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-00000000000d', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 110, false, null),
  ('c1000000-0000-4000-8000-0000000000a1', 'b1000000-0000-4000-8000-000000000008', 'Couverture', 'Implantation géomètre', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-00000000000e', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 111, false, null),
  ('c1000000-0000-4000-8000-0000000000a2', 'b1000000-0000-4000-8000-000000000008', 'Logistique', 'Contrôle altimétrique', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000001', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 112, false, null),
  ('c1000000-0000-4000-8000-0000000000a3', 'b1000000-0000-4000-8000-000000000008', 'Installations', 'Livraison d''agglos', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000002', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 113, false, null),
  ('c1000000-0000-4000-8000-0000000000a4', 'b1000000-0000-4000-8000-000000000008', 'Réserves', 'Seuil non conforme', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000002', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-0000000000a5', 'b1000000-0000-4000-8000-000000000008', 'Logistique', 'Pose des linteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-0000000000a6', 'b1000000-0000-4000-8000-000000000008', 'Installations', 'Coulage de longrine', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-0000000000a7', 'b1000000-0000-4000-8000-000000000008', 'Finitions', 'Ferraillage des semelles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-0000000000a8', 'b1000000-0000-4000-8000-000000000008', 'Charpente', 'Pose de l''échafaudage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-0000000000a9', 'b1000000-0000-4000-8000-000000000009', 'Logistique', 'Bâchage de la façade', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-0000000000aa', 'b1000000-0000-4000-8000-000000000009', 'Installations', 'Réglage des huisseries', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-0000000000ab', 'b1000000-0000-4000-8000-000000000009', 'Finitions', 'Contrôle des aplombs', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-0000000000ac', 'b1000000-0000-4000-8000-000000000009', 'Charpente', 'Coffrage des voiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-0000000000ad', 'b1000000-0000-4000-8000-000000000009', 'Couverture', 'Décoffrage des poteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-0000000000ae', 'b1000000-0000-4000-8000-000000000009', 'Logistique', 'Pose des armatures', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-0000000000af', 'b1000000-0000-4000-8000-000000000009', 'Installations', 'Reprise d''enduit', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-0000000000b0', 'b1000000-0000-4000-8000-000000000009', 'Finitions', 'Étanchéité des relevés', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-0000000000b1', 'b1000000-0000-4000-8000-000000000009', 'Charpente', 'Pose des bastaings', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-0000000000b2', 'b1000000-0000-4000-8000-000000000009', 'Couverture', 'Traitement de charpente', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-0000000000b3', 'b1000000-0000-4000-8000-000000000009', 'Logistique', 'Liteaunage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000e', '2025-12-02', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 410, false, null),
  ('c1000000-0000-4000-8000-0000000000b4', 'b1000000-0000-4000-8000-000000000009', 'Installations', 'Pose des tuiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000001', '2025-12-03', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 411, false, null),
  ('c1000000-0000-4000-8000-0000000000b5', 'b1000000-0000-4000-8000-000000000009', 'Finitions', 'Scellement des garde-corps', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000002', '2025-12-04', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 412, false, null),
  ('c1000000-0000-4000-8000-0000000000b6', 'b1000000-0000-4000-8000-000000000009', 'Charpente', 'Trémie d''escalier', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000003', '2025-12-05', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 413, false, null),
  ('c1000000-0000-4000-8000-0000000000b7', 'b1000000-0000-4000-8000-000000000009', 'Couverture', 'Réservation plomberie', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-12-06', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 414, false, null),
  ('c1000000-0000-4000-8000-0000000000b8', 'b1000000-0000-4000-8000-000000000009', 'Logistique', 'Gainage électrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-12-07', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 415, false, null),
  ('c1000000-0000-4000-8000-0000000000b9', 'b1000000-0000-4000-8000-00000000000a', 'Charpente', 'Test d''étanchéité', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-0000000000ba', 'b1000000-0000-4000-8000-00000000000a', 'Réserves', 'Trappe non affleurante', 'À lever avant réception', 'a1000000-0000-4000-8000-000000000001', null, 'snag', 'snag', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 300, false, null),
  ('c1000000-0000-4000-8000-0000000000bb', 'b1000000-0000-4000-8000-00000000000a', 'Logistique', 'Nettoyage de fin de poste', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-0000000000bc', 'b1000000-0000-4000-8000-00000000000a', 'Installations', 'Implantation géomètre', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-0000000000bd', 'b1000000-0000-4000-8000-00000000000a', 'Finitions', 'Contrôle altimétrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-0000000000be', 'b1000000-0000-4000-8000-00000000000a', 'Charpente', 'Livraison d''agglos', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-0000000000bf', 'b1000000-0000-4000-8000-00000000000a', 'Couverture', 'Pose des linteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-0000000000c0', 'b1000000-0000-4000-8000-00000000000a', 'Logistique', 'Coulage de longrine', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-0000000000c1', 'b1000000-0000-4000-8000-00000000000a', 'Installations', 'Ferraillage des semelles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-0000000000c2', 'b1000000-0000-4000-8000-00000000000a', 'Finitions', 'Pose de l''échafaudage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-0000000000c3', 'b1000000-0000-4000-8000-00000000000a', 'Charpente', 'Bâchage de la façade', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-0000000000c4', 'b1000000-0000-4000-8000-00000000000a', 'Couverture', 'Réglage des huisseries', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-0000000000c5', 'b1000000-0000-4000-8000-00000000000a', 'Logistique', 'Contrôle des aplombs', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000e', '2025-12-02', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 410, false, null),
  ('c1000000-0000-4000-8000-0000000000c6', 'b1000000-0000-4000-8000-00000000000a', 'Installations', 'Coffrage des voiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000001', '2025-12-03', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 411, false, null),
  ('c1000000-0000-4000-8000-0000000000c7', 'b1000000-0000-4000-8000-00000000000a', 'Finitions', 'Décoffrage des poteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000002', '2025-12-04', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 412, false, null),
  ('c1000000-0000-4000-8000-0000000000c8', 'b1000000-0000-4000-8000-00000000000a', 'Charpente', 'Pose des armatures', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000003', '2025-12-05', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 413, false, null),
  ('c1000000-0000-4000-8000-0000000000c9', 'b1000000-0000-4000-8000-00000000000b', 'Charpente', 'Reprise d''enduit', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-0000000000ca', 'b1000000-0000-4000-8000-00000000000b', 'Couverture', 'Étanchéité des relevés', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-0000000000cb', 'b1000000-0000-4000-8000-00000000000b', 'Logistique', 'Pose des bastaings', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-0000000000cc', 'b1000000-0000-4000-8000-00000000000b', 'Installations', 'Traitement de charpente', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-0000000000cd', 'b1000000-0000-4000-8000-00000000000b', 'Finitions', 'Liteaunage', 'Terminé · lot finitions', 'a1000000-0000-4000-8000-000000000007', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 104, false, null),
  ('c1000000-0000-4000-8000-0000000000ce', 'b1000000-0000-4000-8000-00000000000b', 'Charpente', 'Pose des tuiles', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000008', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 105, false, null),
  ('c1000000-0000-4000-8000-0000000000cf', 'b1000000-0000-4000-8000-00000000000b', 'Couverture', 'Scellement des garde-corps', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000009', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 106, false, null),
  ('c1000000-0000-4000-8000-0000000000d0', 'b1000000-0000-4000-8000-00000000000b', 'Logistique', 'Trémie d''escalier', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-00000000000a', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 107, false, null),
  ('c1000000-0000-4000-8000-0000000000d1', 'b1000000-0000-4000-8000-00000000000b', 'Installations', 'Réservation plomberie', 'Terminé · lot installations', 'a1000000-0000-4000-8000-00000000000b', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 108, false, null),
  ('c1000000-0000-4000-8000-0000000000d2', 'b1000000-0000-4000-8000-00000000000b', 'Logistique', 'Gainage électrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-0000000000d3', 'b1000000-0000-4000-8000-00000000000b', 'Installations', 'Test d''étanchéité', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-0000000000d4', 'b1000000-0000-4000-8000-00000000000b', 'Finitions', 'Nettoyage de fin de poste', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-0000000000d5', 'b1000000-0000-4000-8000-00000000000b', 'Charpente', 'Implantation géomètre', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-0000000000d6', 'b1000000-0000-4000-8000-00000000000b', 'Couverture', 'Contrôle altimétrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-0000000000d7', 'b1000000-0000-4000-8000-00000000000b', 'Logistique', 'Livraison d''agglos', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-0000000000d8', 'b1000000-0000-4000-8000-00000000000b', 'Installations', 'Pose des linteaux', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-0000000000d9', 'b1000000-0000-4000-8000-00000000000b', 'Finitions', 'Coulage de longrine', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-0000000000da', 'b1000000-0000-4000-8000-00000000000b', 'Charpente', 'Ferraillage des semelles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-0000000000db', 'b1000000-0000-4000-8000-00000000000b', 'Couverture', 'Pose de l''échafaudage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-0000000000dc', 'b1000000-0000-4000-8000-00000000000b', 'Logistique', 'Bâchage de la façade', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000e', '2025-12-02', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 410, false, null),
  ('c1000000-0000-4000-8000-0000000000dd', 'b1000000-0000-4000-8000-00000000000b', 'Installations', 'Réglage des huisseries', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000001', '2025-12-03', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 411, false, null),
  ('c1000000-0000-4000-8000-0000000000de', 'b1000000-0000-4000-8000-00000000000c', 'Charpente', 'Contrôle des aplombs', 'Terminé · lot charpente', 'a1000000-0000-4000-8000-000000000003', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 100, false, null),
  ('c1000000-0000-4000-8000-0000000000df', 'b1000000-0000-4000-8000-00000000000c', 'Couverture', 'Coffrage des voiles', 'Terminé · lot couverture', 'a1000000-0000-4000-8000-000000000004', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 101, false, null),
  ('c1000000-0000-4000-8000-0000000000e0', 'b1000000-0000-4000-8000-00000000000c', 'Logistique', 'Décoffrage des poteaux', 'Terminé · lot logistique', 'a1000000-0000-4000-8000-000000000005', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 102, false, null),
  ('c1000000-0000-4000-8000-0000000000e1', 'b1000000-0000-4000-8000-00000000000c', 'Installations', 'Pose des armatures', 'Terminé · lot installations', 'a1000000-0000-4000-8000-000000000006', '2025-11-10', 'done', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 103, false, null),
  ('c1000000-0000-4000-8000-0000000000e2', 'b1000000-0000-4000-8000-00000000000c', 'Couverture', 'Reprise des fondations', 'Échéance dépassée', 'a1000000-0000-4000-8000-000000000004', '2025-11-16', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 200, false, null),
  ('c1000000-0000-4000-8000-0000000000e3', 'b1000000-0000-4000-8000-00000000000c', 'Logistique', 'Reprise d''enduit', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-11-22', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 400, false, null),
  ('c1000000-0000-4000-8000-0000000000e4', 'b1000000-0000-4000-8000-00000000000c', 'Installations', 'Étanchéité des relevés', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000005', '2025-11-23', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 401, false, null),
  ('c1000000-0000-4000-8000-0000000000e5', 'b1000000-0000-4000-8000-00000000000c', 'Finitions', 'Pose des bastaings', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000006', '2025-11-24', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 402, false, null),
  ('c1000000-0000-4000-8000-0000000000e6', 'b1000000-0000-4000-8000-00000000000c', 'Charpente', 'Traitement de charpente', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000007', '2025-11-25', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 403, false, null),
  ('c1000000-0000-4000-8000-0000000000e7', 'b1000000-0000-4000-8000-00000000000c', 'Couverture', 'Liteaunage', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000008', '2025-11-26', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 404, false, null),
  ('c1000000-0000-4000-8000-0000000000e8', 'b1000000-0000-4000-8000-00000000000c', 'Logistique', 'Pose des tuiles', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000009', '2025-11-27', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 405, false, null),
  ('c1000000-0000-4000-8000-0000000000e9', 'b1000000-0000-4000-8000-00000000000c', 'Installations', 'Scellement des garde-corps', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000a', '2025-11-28', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 406, false, null),
  ('c1000000-0000-4000-8000-0000000000ea', 'b1000000-0000-4000-8000-00000000000c', 'Finitions', 'Trémie d''escalier', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000b', '2025-11-29', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 407, false, null),
  ('c1000000-0000-4000-8000-0000000000eb', 'b1000000-0000-4000-8000-00000000000c', 'Charpente', 'Réservation plomberie', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000c', '2025-11-30', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 408, false, null),
  ('c1000000-0000-4000-8000-0000000000ec', 'b1000000-0000-4000-8000-00000000000c', 'Couverture', 'Gainage électrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000d', '2025-12-01', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 409, false, null),
  ('c1000000-0000-4000-8000-0000000000ed', 'b1000000-0000-4000-8000-00000000000c', 'Logistique', 'Test d''étanchéité', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-00000000000e', '2025-12-02', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 410, false, null),
  ('c1000000-0000-4000-8000-0000000000ee', 'b1000000-0000-4000-8000-00000000000c', 'Installations', 'Nettoyage de fin de poste', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000001', '2025-12-03', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 411, false, null),
  ('c1000000-0000-4000-8000-0000000000ef', 'b1000000-0000-4000-8000-00000000000c', 'Finitions', 'Implantation géomètre', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000002', '2025-12-04', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 412, false, null),
  ('c1000000-0000-4000-8000-0000000000f0', 'b1000000-0000-4000-8000-00000000000c', 'Charpente', 'Contrôle altimétrique', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000003', '2025-12-05', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 413, false, null),
  ('c1000000-0000-4000-8000-0000000000f1', 'b1000000-0000-4000-8000-00000000000c', 'Couverture', 'Livraison d''agglos', 'Planifiée sur la semaine à venir', 'a1000000-0000-4000-8000-000000000004', '2025-12-06', 'planned', 'task', 'a1000000-0000-4000-8000-000000000001', '2025-11-01T08:00:00.000Z', 414, false, null);

insert into public.photos (
  id, chantier_id, task_id, caption, palette, storage_path, created_by, created_at
) values
  ('d1000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', null, 'Ferraillage', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-21T10:50:00.000Z'),
  ('d1000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000001', null, 'Réservations', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-21T10:45:00.000Z'),
  ('d1000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000001', null, 'Façade nord', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-21T10:40:00.000Z'),
  ('d1000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000001', null, 'Escalier', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-21T10:35:00.000Z'),
  ('d1000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000001', null, 'Livraison', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-21T10:30:00.000Z'),
  ('d1000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 1', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-10T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 2', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-11T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000008', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 3', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-12T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 4', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-13T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000000a', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 5', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-14T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000000b', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 6', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-15T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000000c', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 7', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-16T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000000d', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 8', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-17T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000000e', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 9', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-18T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000000f', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 10', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-19T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000010', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 11', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-10T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000011', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 12', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-11T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000012', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 13', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-12T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000013', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 14', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-13T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000014', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 15', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-14T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000015', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 16', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-15T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000016', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 17', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-16T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000017', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 18', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-17T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000018', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 19', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-18T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000019', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 20', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-19T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000001a', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 21', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-10T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000001b', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 22', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-11T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000001c', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 23', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-12T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000001d', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 24', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-13T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000001e', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 25', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-14T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000001f', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 26', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-15T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000020', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 27', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-16T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000021', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 28', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-17T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000022', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 29', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-18T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000023', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 30', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-19T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000024', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 31', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-10T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000025', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 32', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-11T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000026', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 33', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-12T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000027', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 34', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-13T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000028', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 35', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-14T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000029', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 36', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-15T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000002a', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 37', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-16T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000002b', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 38', 2, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-17T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000002c', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 39', 3, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-18T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000002d', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 40', 4, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-19T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000002e', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 41', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-10T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000002f', 'b1000000-0000-4000-8000-000000000001', null, 'Suivi de chantier 42', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-11T09:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000030', 'b1000000-0000-4000-8000-000000000001', 'c1000000-0000-4000-8000-000000000005', 'Joint de dilatation', 1, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-20T16:00:00.000Z'),
  ('d1000000-0000-4000-8000-000000000031', 'b1000000-0000-4000-8000-000000000002', null, 'Façade', 0, null, 'a1000000-0000-4000-8000-000000000003', '2025-11-21T09:30:00.000Z'),
  ('d1000000-0000-4000-8000-000000000032', 'b1000000-0000-4000-8000-000000000002', null, 'Menuiseries', 1, null, 'a1000000-0000-4000-8000-000000000003', '2025-11-21T09:29:00.000Z'),
  ('d1000000-0000-4000-8000-000000000033', 'b1000000-0000-4000-8000-000000000002', null, 'Toiture', 2, null, 'a1000000-0000-4000-8000-000000000003', '2025-11-21T09:28:00.000Z'),
  ('d1000000-0000-4000-8000-000000000034', 'b1000000-0000-4000-8000-000000000002', null, 'Cuisine', 3, null, 'a1000000-0000-4000-8000-000000000003', '2025-11-21T09:27:00.000Z'),
  ('d1000000-0000-4000-8000-000000000035', 'b1000000-0000-4000-8000-000000000002', null, 'Salle d''eau', 4, null, 'a1000000-0000-4000-8000-000000000003', '2025-11-21T09:26:00.000Z'),
  ('d1000000-0000-4000-8000-000000000036', 'b1000000-0000-4000-8000-000000000002', null, 'Jardin', 0, null, 'a1000000-0000-4000-8000-000000000003', '2025-11-21T09:25:00.000Z'),
  ('d1000000-0000-4000-8000-000000000037', 'b1000000-0000-4000-8000-000000000004', null, 'Réception 1', 0, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-21T08:10:00.000Z'),
  ('d1000000-0000-4000-8000-000000000038', 'b1000000-0000-4000-8000-000000000004', null, 'Réception 2', 1, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-21T08:11:00.000Z'),
  ('d1000000-0000-4000-8000-000000000039', 'b1000000-0000-4000-8000-000000000004', null, 'Réception 3', 2, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-21T08:12:00.000Z'),
  ('d1000000-0000-4000-8000-00000000003a', 'b1000000-0000-4000-8000-000000000004', null, 'Réception 4', 3, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-21T08:13:00.000Z'),
  ('d1000000-0000-4000-8000-00000000003b', 'b1000000-0000-4000-8000-000000000003', null, 'Zone confinée 1', 0, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-19T08:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000003c', 'b1000000-0000-4000-8000-000000000003', null, 'Zone confinée 2', 1, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-19T08:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000003d', 'b1000000-0000-4000-8000-000000000003', null, 'Zone confinée 3', 2, null, 'a1000000-0000-4000-8000-000000000002', '2025-11-19T08:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000003e', 'b1000000-0000-4000-8000-000000000005', null, 'Charpente 1', 0, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-18T08:00:00.000Z'),
  ('d1000000-0000-4000-8000-00000000003f', 'b1000000-0000-4000-8000-000000000005', null, 'Charpente 2', 1, null, 'a1000000-0000-4000-8000-000000000004', '2025-11-18T08:00:00.000Z');

insert into public.documents (id, chantier_id, name, category, created_at) values
  ('e1000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', 'Plan RDC architecte', 'Plan', '2025-10-05T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000001', 'Plan R+1', 'Plan', '2025-10-06T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000001', 'CCTP gros œuvre', 'Administratif', '2025-10-07T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000001', 'CCAP', 'Administratif', '2025-10-08T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000001', 'Planning contractuel', 'Administratif', '2025-10-09T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000001', 'PV de réunion S45', 'PV', '2025-10-10T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000001', 'PV de réunion S46', 'PV', '2025-10-11T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000008', 'b1000000-0000-4000-8000-000000000001', 'PV de réception partielle', 'PV', '2025-10-12T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000001', 'DOE charpente (brouillon)', 'Administratif', '2025-10-13T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000000a', 'b1000000-0000-4000-8000-000000000001', 'Attestation décennale', 'Administratif', '2025-10-14T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000000b', 'b1000000-0000-4000-8000-000000000001', 'DIC', 'Sécurité', '2025-10-15T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000000c', 'b1000000-0000-4000-8000-000000000001', 'PPSPS', 'Sécurité', '2025-10-16T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000000d', 'b1000000-0000-4000-8000-000000000001', 'Rapport bureau de contrôle', 'Contrôle', '2025-10-17T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000000e', 'b1000000-0000-4000-8000-000000000001', 'Bon de commande toupie', 'Administratif', '2025-10-18T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000000f', 'b1000000-0000-4000-8000-000000000001', 'Fiche technique du joint', 'Contrôle', '2025-10-19T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000010', 'b1000000-0000-4000-8000-000000000001', 'Avis technique façade', 'Contrôle', '2025-10-20T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000011', 'b1000000-0000-4000-8000-000000000001', 'Plan de géomètre', 'Plan', '2025-10-21T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000012', 'b1000000-0000-4000-8000-000000000002', 'Planning Maison Perret', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000013', 'b1000000-0000-4000-8000-000000000003', 'Planning École de Seynod', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000014', 'b1000000-0000-4000-8000-000000000004', 'Planning Bureaux Arve', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000015', 'b1000000-0000-4000-8000-000000000005', 'Planning Chalet Bouvier', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000016', 'b1000000-0000-4000-8000-000000000006', 'Planning Atelier Fontaine', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000017', 'b1000000-0000-4000-8000-000000000007', 'Planning Immeuble Pré Billy', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000018', 'b1000000-0000-4000-8000-000000000008', 'Planning Villa Duingt', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-000000000019', 'b1000000-0000-4000-8000-000000000009', 'Planning Gymnase Poisy', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000001a', 'b1000000-0000-4000-8000-00000000000a', 'Planning Mairie de Sillingy', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000001b', 'b1000000-0000-4000-8000-00000000000b', 'Planning Résidence Semnoz', 'Administratif', '2025-11-01T08:00:00.000Z'),
  ('e1000000-0000-4000-8000-00000000001c', 'b1000000-0000-4000-8000-00000000000c', 'Planning Hangar Vovray', 'Administratif', '2025-11-01T08:00:00.000Z');

insert into public.time_entries (
  id, company_id, profile_id, chantier_id, started_at, ended_at, hours
) values
  ('f1000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000001', '2025-11-20T06:30:00.000Z', '2025-11-21T06:30:00.000Z', 24),
  ('f1000000-0000-4000-8000-000000000002', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000003', '2025-11-20T06:30:00.000Z', '2025-11-21T05:30:00.000Z', 23),
  ('f1000000-0000-4000-8000-000000000003', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000002', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-000000000004', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000003', '2025-11-20T06:30:00.000Z', '2025-11-20T14:00:00.000Z', 7.5),
  ('f1000000-0000-4000-8000-000000000005', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000005', '2025-11-19T06:30:00.000Z', '2025-11-19T22:00:00.000Z', 15.5),
  ('f1000000-0000-4000-8000-000000000006', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000007', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-000000000007', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000006', 'b1000000-0000-4000-8000-000000000006', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-000000000008', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000007', 'b1000000-0000-4000-8000-000000000004', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-000000000009', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000008', 'b1000000-0000-4000-8000-00000000000b', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-00000000000a', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-000000000009', 'b1000000-0000-4000-8000-000000000008', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-00000000000b', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-00000000000a', 'b1000000-0000-4000-8000-000000000009', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-00000000000c', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-00000000000b', 'b1000000-0000-4000-8000-00000000000a', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-00000000000d', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-00000000000c', 'b1000000-0000-4000-8000-00000000000c', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-00000000000e', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-00000000000d', 'b1000000-0000-4000-8000-000000000005', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22),
  ('f1000000-0000-4000-8000-00000000000f', 'a0000000-0000-4000-8000-000000000001', 'a1000000-0000-4000-8000-00000000000e', 'b1000000-0000-4000-8000-000000000006', '2025-11-20T06:30:00.000Z', '2025-11-21T04:30:00.000Z', 22);

insert into public.activities (
  id, chantier_id, actor_id, actor_name, body, tone, created_at
) values
  ('f2000000-0000-4000-8000-000000000001', 'b1000000-0000-4000-8000-000000000002', 'a1000000-0000-4000-8000-000000000003', 'Yanis', 'a ajouté 6 photos · Maison Perret', 'green', '2025-11-21T09:40:00.000Z'),
  ('f2000000-0000-4000-8000-000000000002', 'b1000000-0000-4000-8000-000000000004', 'a1000000-0000-4000-8000-000000000002', 'Inès', 'a validé le PV de réception · Bureaux Arve', 'blue', '2025-11-21T09:05:00.000Z'),
  ('f2000000-0000-4000-8000-000000000003', 'b1000000-0000-4000-8000-000000000005', null, null, 'Livraison décalée au 26/11 · Chalet Bouvier', 'amber', '2025-11-21T08:20:00.000Z'),
  ('f2000000-0000-4000-8000-000000000004', 'b1000000-0000-4000-8000-000000000001', null, null, 'Réserve ajoutée : joint de dilatation · Tilleuls', 'red', '2025-11-20T16:10:00.000Z'),
  ('f2000000-0000-4000-8000-000000000005', 'b1000000-0000-4000-8000-000000000003', 'a1000000-0000-4000-8000-000000000004', 'Marc', 'a pointé 7,5 h · École de Seynod', 'blue', '2025-11-20T15:45:00.000Z');
