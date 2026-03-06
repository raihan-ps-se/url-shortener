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
    pgm.sql(`create table public.clicks (
  id serial not null,
  url_id integer not null,
  clicked_at timestamp without time zone null default now(),
  constraint clicks_pkey primary key (id),
  constraint clicks_url_id_fkey foreign KEY (url_id) references urls (id)
) TABLESPACE pg_default;`)
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.sql(`drop table clicks`)
};
