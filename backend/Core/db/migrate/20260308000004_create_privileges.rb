class CreatePrivileges < ActiveRecord::Migration[8.0]
  def change
    create_table :privileges do |t|
      t.string  :name,      null: false
      t.string  :description
      t.string  :code,      null: false
      t.boolean :is_active, default: false
      t.integer :position,  default: 0, null: false
      t.uuid    :uuid,      default: -> { "gen_random_uuid()" }, null: false

      t.timestamps
    end

    add_index :privileges, :uuid,     unique: true
    add_index :privileges, :code,     unique: true
    add_index :privileges, :position
  end
end
