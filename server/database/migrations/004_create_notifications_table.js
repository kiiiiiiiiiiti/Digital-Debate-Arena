exports.up = function(knex) {
  return knex.schema.createTable('notifications', function(table) {
    table.increments('id').primary();
    table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('type', 50).notNullable(); // challenge, reminder, system, achievement, etc.
    table.string('title', 255).notNullable();
    table.text('message').notNullable();
    table.json('data'); // Additional data for the notification
    table.boolean('is_read').defaultTo(false);
    table.boolean('is_archived').defaultTo(false);
    table.timestamp('read_at');
    table.timestamp('expires_at');
    table.timestamps(true, true);
    
    // Indexes
    table.index(['user_id']);
    table.index(['user_id', 'is_read']);
    table.index(['type']);
    table.index(['created_at']);
    table.index(['expires_at']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('notifications');
};
