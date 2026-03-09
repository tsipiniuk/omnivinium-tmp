class Permission < ApplicationRecord
  belongs_to :role
  belongs_to :privilege

  scope :active, -> { where(is_active: true) }
end
