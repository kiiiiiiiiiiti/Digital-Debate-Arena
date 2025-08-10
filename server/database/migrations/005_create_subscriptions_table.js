exports.up = function(knex) {
  return knex.schema.createTable('subscriptions', function(table) {
    table.increments('id').primary();
    table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('plan_type', 50).notNullable(); // basic, premium, pro
    table.string('status', 20).notNullable(); // active, cancelled, expired, pending
    table.string('stripe_subscription_id', 255);
    table.string('stripe_customer_id', 255);
    table.decimal('amount', 10, 2).notNullable();
    table.string('currency', 3).defaultTo('USD');
    table.string('billing_cycle', 20).notNullable(); // monthly, yearly
    table.timestamp('current_period_start');
    table.timestamp('current_period_end');
    table.timestamp('cancelled_at');
    table.timestamp('ended_at');
    table.json('features');
    table.timestamps(true, true);
    
    // Indexes
    table.index(['user_id']);
    table.index(['status']);
    table.index(['plan_type']);
    table.index(['stripe_subscription_id']);
    table.index(['stripe_customer_id']);
    table.index(['current_period_end']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('subscriptions');
};
