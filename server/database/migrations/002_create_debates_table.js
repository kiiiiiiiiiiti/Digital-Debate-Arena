exports.up = function(knex) {
  return knex.schema.createTable('debates', function(table) {
    table.increments('id').primary();
    table.string('title', 255).notNullable();
    table.text('description');
    table.string('topic', 500).notNullable();
    table.string('category', 100).notNullable();
    table.string('difficulty', 20).notNullable(); // beginner, intermediate, advanced
    table.string('format', 50).notNullable(); // timed, untimed, structured
    table.integer('max_duration').notNullable(); // in minutes
    table.integer('round_time').notNullable(); // in minutes
    table.integer('total_rounds').notNullable();
    table.string('status', 20).defaultTo('upcoming'); // upcoming, live, completed, cancelled
    table.boolean('is_public').defaultTo(true);
    table.boolean('is_featured').defaultTo(false);
    table.integer('max_spectators').defaultTo(1000);
    table.integer('current_spectators').defaultTo(0);
    table.integer('pro_user_id').references('id').inTable('users');
    table.integer('con_user_id').references('id').inTable('users');
    table.integer('moderator_id').references('id').inTable('users');
    table.integer('winner_id').references('id').inTable('users');
    table.string('winner_side', 10); // pro, con, draw
    table.decimal('pro_score', 5, 2);
    table.decimal('con_score', 5, 2);
    table.timestamp('scheduled_at');
    table.timestamp('started_at');
    table.timestamp('ended_at');
    table.json('settings');
    table.json('rules');
    table.json('tags');
    table.timestamps(true, true);
    
    // Indexes
    table.index(['status']);
    table.index(['category']);
    table.index(['difficulty']);
    table.index(['is_public']);
    table.index(['is_featured']);
    table.index(['scheduled_at']);
    table.index(['started_at']);
    table.index(['pro_user_id']);
    table.index(['con_user_id']);
    table.index(['moderator_id']);
    table.index(['winner_id']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('debates');
};
