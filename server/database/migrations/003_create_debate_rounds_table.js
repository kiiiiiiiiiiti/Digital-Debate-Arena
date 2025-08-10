exports.up = function(knex) {
  return knex.schema.createTable('debate_rounds', function(table) {
    table.increments('id').primary();
    table.integer('debate_id').references('id').inTable('debates').onDelete('CASCADE');
    table.integer('round_number').notNullable();
    table.string('round_type', 50).notNullable(); // opening, rebuttal, closing, etc.
    table.integer('speaker_id').references('id').inTable('users');
    table.string('speaker_side', 10).notNullable(); // pro, con
    table.text('argument_text');
    table.integer('time_used').defaultTo(0); // in seconds
    table.integer('time_limit').notNullable(); // in seconds
    table.decimal('ai_score', 5, 2);
    table.json('ai_feedback');
    table.json('audience_reactions');
    table.boolean('is_completed').defaultTo(false);
    table.timestamp('started_at');
    table.timestamp('ended_at');
    table.timestamps(true, true);
    
    // Indexes
    table.index(['debate_id']);
    table.index(['debate_id', 'round_number']);
    table.index(['speaker_id']);
    table.index(['speaker_side']);
    table.index(['is_completed']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('debate_rounds');
};
