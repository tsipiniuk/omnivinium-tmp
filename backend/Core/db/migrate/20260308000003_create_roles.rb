class CreateRoles < ActiveRecord::Migration[8.0]
  def change
    create_table :roles do |t|
      t.string  :name,           null: false
      t.string  :description
      t.boolean :is_full_access, default: false
      t.boolean :is_system,      default: false
      t.string  :role_type
      t.uuid    :uuid,           default: -> { "gen_random_uuid()" }, null: false
      t.datetime :deleted_at

      t.timestamps
    end

    add_index :roles, :uuid,       unique: true
    add_index :roles, :deleted_at
  end
end
