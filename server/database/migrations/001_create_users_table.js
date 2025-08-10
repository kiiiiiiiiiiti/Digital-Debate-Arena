exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.increments('id').primary();
    table.string('username', 50).unique().notNullable();
    table.string('email', 255).unique().notNullable();
    table.string('password_hash', 255).notNullable();
    table.string('first_name', 100);
    table.string('last_name', 100);
    table.text('bio');
    table.string('avatar_url', 500);
    table.string('location', 100);
    table.string('timezone', 50);
    table.string('language', 10).defaultTo('en');
    table.integer('experience_points').defaultTo(0);
    table.integer('level').defaultTo(1);
    table.integer('debates_won').defaultTo(0);
    table.integer('debates_lost').defaultTo(0);
    table.integer('debates_drawn').defaultTo(0);
    table.decimal('win_rate', 5, 2).defaultTo(0);
    table.decimal('average_score', 5, 2).defaultTo(0);
    table.boolean('is_verified').defaultTo(false);
    table.boolean('is_premium').defaultTo(false);
    table.boolean('is_banned').defaultTo(false);
    table.timestamp('last_active_at');
    table.timestamp('email_verified_at');
    table.string('email_verification_token', 255);
    table.string('password_reset_token', 255);
    table.timestamp('password_reset_expires_at');
    table.json('preferences');
    table.json('achievements');
    table.timestamps(true, true);
    
    // Indexes
    table.index(['username']);
    table.index(['email']);
    table.index(['experience_points']);
    table.index(['level']);
    table.index(['win_rate']);
    table.index(['last_active_at']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('users');
};
