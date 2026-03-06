/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.sql(`create table public.urls (
  id serial not null,
  slug character varying(255) not null,
  original_url text not null,
  created_at timestamp without time zone null default now(),
  constraint urls_pkey primary key (id),
  constraint urls_slug_key unique (slug)
) TABLESPACE pg_default;`)
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.sql('DROP TABLE urls');
};
