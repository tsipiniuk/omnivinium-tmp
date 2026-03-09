class CreatePermissions < ActiveRecord::Migration[8.0]
  def change
    create_table :permissions do |t|
      t.references :role,      null: false, foreign_key: true
      t.references :privilege, null: false, foreign_key: true
      t.boolean    :is_active, default: false
      t.uuid       :uuid,      default: -> { "gen_random_uuid()" }, null: false

      t.timestamps
    end

    add_index :permissions, :uuid, unique: true
  end
end
